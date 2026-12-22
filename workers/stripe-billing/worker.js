const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", ...extra }
});

function corsHeaders(origin, env) {
  const allowed = env.ALLOWED_ORIGIN || "https://draghiciu75-svg.github.io";
  return {
    "access-control-allow-origin": origin === allowed ? allowed : "null",
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "content-type, stripe-signature",
    "vary": "Origin"
  };
}

function hex(buffer) {
  return [...new Uint8Array(buffer)].map(value => value.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

async function verifyStripeSignature(payload, header, secret) {
  if (!header || !secret) return false;
  const parts = header.split(",").map(value => value.split("="));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value);
  if (!timestamp || !/^\d+$/.test(timestamp) || !signatures.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signed = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(timestamp + "." + payload));
  const expected = hex(signed);
  return signatures.some(signature => constantTimeEqual(signature, expected));
}

async function createCheckout(request, env, origin) {
  if (env.ALLOW_CHECKOUT !== "true") return json({ error: "Checkout is not enabled yet." }, 503, corsHeaders(origin, env));
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_PRICE_ID || !env.SITE_URL) {
    return json({ error: "Billing is not configured." }, 503, corsHeaders(origin, env));
  }
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON." }, 400, corsHeaders(origin, env)); }
  const email = String(body.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ error: "A valid email address is required." }, 400, corsHeaders(origin, env));
  }

  const form = new URLSearchParams();
  form.set("mode", "subscription");
  form.set("line_items[0][price]", env.STRIPE_PRICE_ID);
  form.set("line_items[0][quantity]", "1");
  form.set("customer_email", email);
  form.set("success_url", env.SITE_URL.replace(/\/$/, "") + "/pro-success.html?session_id={CHECKOUT_SESSION_ID}");
  form.set("cancel_url", env.SITE_URL.replace(/\/$/, "") + "/pro.html?checkout=cancelled");
  form.set("allow_promotion_codes", "true");
  form.set("subscription_data[metadata][product]", "not-your-church-ai-companion-pro");

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      "authorization": "Bearer " + env.STRIPE_SECRET_KEY,
      "content-type": "application/x-www-form-urlencoded"
    },
    body: form
  });
  const result = await response.json();
  if (!response.ok || !result.url) {
    return json({ error: "Unable to start checkout. Please try again later." }, 502, corsHeaders(origin, env));
  }
  return json({ url: result.url }, 200, corsHeaders(origin, env));
}

async function saveSubscription(subscription, email, env) {
  if (!env.DB || !subscription?.id || !subscription?.customer) return;
  await env.DB.prepare(`
    INSERT INTO subscriptions
      (stripe_subscription_id, stripe_customer_id, customer_email, status, current_period_end, cancel_at_period_end, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(stripe_subscription_id) DO UPDATE SET
      stripe_customer_id = excluded.stripe_customer_id,
      customer_email = COALESCE(excluded.customer_email, subscriptions.customer_email),
      status = excluded.status,
      current_period_end = excluded.current_period_end,
      cancel_at_period_end = excluded.cancel_at_period_end,
      updated_at = excluded.updated_at
  `).bind(
    subscription.id,
    String(subscription.customer),
    email || null,
    subscription.status || "unknown",
    subscription.current_period_end || null,
    subscription.cancel_at_period_end ? 1 : 0,
    new Date().toISOString()
  ).run();
}

async function handleWebhook(request, env) {
  if (!env.STRIPE_WEBHOOK_SECRET || !env.STRIPE_SECRET_KEY) return json({ error: "Webhook is not configured." }, 503);
  const payload = await request.text();
  const valid = await verifyStripeSignature(payload, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET);
  if (!valid) return json({ error: "Invalid webhook signature." }, 400);

  const event = JSON.parse(payload);
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.subscription) {
      const response = await fetch("https://api.stripe.com/v1/subscriptions/" + encodeURIComponent(session.subscription), {
        headers: { "authorization": "Bearer " + env.STRIPE_SECRET_KEY }
      });
      if (response.ok) await saveSubscription(await response.json(), session.customer_details?.email || session.customer_email, env);
    }
  } else if (event.type === "customer.subscription.created" ||
             event.type === "customer.subscription.updated" ||
             event.type === "customer.subscription.deleted") {
    await saveSubscription(event.data.object, null, env);
  }
  return json({ received: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "https://draghiciu75-svg.github.io";
    if (request.method === "OPTIONS") {
      if (origin !== allowed) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin, env) });
    }
    if (url.pathname === "/api/webhook" && request.method === "POST") return handleWebhook(request, env);
    if (url.pathname === "/api/create-checkout-session" && request.method === "POST") {
      if (origin !== allowed) return json({ error: "Origin not allowed." }, 403);
      return createCheckout(request, env, origin);
    }
    return json({ error: "Not found." }, 404);
  }
};
