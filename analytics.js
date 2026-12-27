(function () {
  var MEASUREMENT_ID = "G-SDRSKB75TZ";
  var STORAGE_KEY = "wrs-analytics-consent";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  function readConsent() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveConsent(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) {}
  }

  var analyticsLoaded = false;

  function loadAnalytics() {
    window["ga-disable-" + MEASUREMENT_ID] = false;
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
    document.head.appendChild(script);
    gtag("js", new Date());
    gtag("config", MEASUREMENT_ID);
  }

  function grantConsent() {
    gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    loadAnalytics();
  }

  function pageLanguage() {
    var path = window.location.pathname;
    if (path.indexOf("/ro/") !== -1) return "ro";
    if (path.indexOf("/de/") !== -1) return "de";
    return "en";
  }

  function rootBase() {
    var current = document.currentScript;
    if (current && current.src) return current.src.replace(/analytics\.js(\?.*)?$/, "");
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      if (/analytics\.js(\?.*)?$/.test(scripts[i].src || "")) return scripts[i].src.replace(/analytics\.js(\?.*)?$/, "");
    }
    return "./";
  }

  var texts = {
    en: {
      message: "We use Google Analytics, with your consent, to understand how the site is used. No analytics data is collected before you choose.",
      accept: "Accept",
      decline: "Decline",
      privacy: "Privacy notice",
      privacyUrl: "privacy.html"
    },
    ro: {
      message: "Folosim Google Analytics, cu acordul tău, pentru a înțelege cum este folosit site-ul. Nu se colectează date de analiză înainte de alegerea ta.",
      accept: "Accept",
      decline: "Refuz",
      privacy: "Confidențialitate",
      privacyUrl: "ro/confidentialitate.html"
    },
    de: {
      message: "Wir verwenden Google Analytics mit deiner Einwilligung, um zu verstehen, wie die Website genutzt wird. Es werden keine Analysedaten gesammelt, bevor du dich entscheidest.",
      accept: "Akzeptieren",
      decline: "Ablehnen",
      privacy: "Datenschutzerklärung",
      privacyUrl: "de/confidentialitate.html"
    }
  };

  function showBanner() {
    var text = texts[pageLanguage()];
    var banner = document.createElement("div");
    banner.setAttribute("role", "region");
    banner.id = "analyticsBanner";
    banner.setAttribute("aria-label", "Analytics consent");
    banner.style.cssText = "position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#142d27;color:#fff;padding:16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;font-family:inherit;font-size:14px;line-height:1.5;box-shadow:0 -2px 12px rgba(0,0,0,.25)";

    var message = document.createElement("span");
    message.style.cssText = "flex:1 1 320px;max-width:720px";
    message.textContent = text.message + " ";

    var privacyLink = document.createElement("a");
    privacyLink.href = rootBase() + text.privacyUrl;
    privacyLink.textContent = text.privacy;
    privacyLink.style.cssText = "color:#fff;text-decoration:underline";
    message.appendChild(privacyLink);

    var accept = document.createElement("button");
    accept.type = "button";
    accept.textContent = text.accept;
    accept.style.cssText = "background:#fff;color:#142d27;border:0;border-radius:6px;padding:8px 20px;font-size:14px;cursor:pointer;font-weight:600";
    accept.addEventListener("click", function () {
      saveConsent("granted");
      banner.remove();
      grantConsent();
    });

    var decline = document.createElement("button");
    decline.type = "button";
    decline.textContent = text.decline;
    decline.style.cssText = "background:transparent;color:#fff;border:1px solid #fff;border-radius:6px;padding:8px 20px;font-size:14px;cursor:pointer";
    decline.addEventListener("click", function () {
      saveConsent("denied");
      banner.remove();
      revokeConsent();
    });

    banner.appendChild(message);
    banner.appendChild(accept);
    banner.appendChild(decline);
    document.body.appendChild(banner);
  }

  function revokeConsent() {
    window["ga-disable-" + MEASUREMENT_ID] = true;
    gtag("consent", "update", { analytics_storage: "denied" });
    var host = window.location.hostname;
    document.cookie.split(";").forEach(function (pair) {
      var name = pair.split("=")[0].trim();
      if (name !== "_ga" && name.indexOf("_ga_") !== 0) return;
      ["", "; domain=" + host, "; domain=." + host].forEach(function (domain) {
        document.cookie = name + "=; Max-Age=0; path=/" + domain;
      });
    });
  }

  // A permanent footer control, so the choice can be changed at any time
  function addSettingsButton() {
    var groups = document.querySelectorAll(".footer-links");
    if (!groups.length) return;
    var labels = { en: "Cookie settings", ro: "Setări cookie", de: "Cookie-Einstellungen" };
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = labels[pageLanguage()];
    button.style.cssText = "display:block;background:none;border:0;padding:7px 0;color:#ffffffb8;font:inherit;font-size:.8rem;cursor:pointer;text-align:left";
    button.addEventListener("click", function () {
      if (!document.getElementById("analyticsBanner")) showBanner();
    });
    groups[groups.length - 1].appendChild(button);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addSettingsButton);
  else addSettingsButton();

  var consent = readConsent();
  if (consent === "granted") {
    grantConsent();
  } else if (consent !== "denied") {
    if (document.body) showBanner();
    else document.addEventListener("DOMContentLoaded", showBanner);
  }
})();
