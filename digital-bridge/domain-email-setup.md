# Digital Bridge — Domain & Google Workspace Setup Checklist

## Confirmed decisions
- Domains to register: digitalbridgebacau.ro and digitalbridgebacau.com
- Primary international brand/domain: digitalbridgebacau.com
- Romanian domain: digitalbridgebacau.ro
- Email platform: Google Workspace
- Initial US market: Michigan

## Important status
Neither domain has been purchased or verified as available. No email account has been created. Do not publish either address as active until registration, DNS setup and sending/receiving tests are complete.

## 1. Before registration
1. Open the official RoTLD domain registration page and check digitalbridgebacau.ro.
2. Check digitalbridgebacau.com using an ICANN RDAP lookup and confirm availability with the chosen ICANN-accredited registrar.
3. If both are available, register both promptly. Domain names are allocated first-come, first-served.
4. Register both in the same legal owner's name (the individual or legal entity that will actually control the brand). Enter accurate billing and contact details.
5. Enable automatic renewal, registrar account MFA and domain transfer lock. Use a recovery email address that is not hosted on either new domain.
6. Save invoices, account recovery codes and registrar details in a secure password manager.

## 2. .ro registration
Use the official RoTLD registration process:
- Submit the registration form.
- Check every registrant and billing field before submitting; RoTLD warns that the request details cannot simply be edited after submission.
- Pay the pro-forma invoice using the supplied instructions.
- The domain is activated after payment confirmation.
- Configure DNS/nameservers in the domain administration area or at the DNS provider.

Official guide: https://www.rotld.ro/registration-procedure/

## 3. .com registration
- Use an ICANN-accredited registrar.
- Check the exact name and renewal price, not only the introductory price.
- Check renewal, transfer, privacy, DNSSEC and auto-renew terms before paying.
- Keep registrant contact information current.
- Enable MFA and transfer lock.

ICANN registration information: https://www.icann.org/resources/pages/domain-name-registration-process-2023-11-02-en.html
ICANN lookup: https://lookup.icann.org/

## 4. Google Workspace — recommended structure
Use digitalbridgebacau.com as the primary domain and add digitalbridgebacau.ro as a user alias domain. For a one-person business, a domain alias means the same user can receive mail at both domain names without paying for a second user. Verify the exact account options during setup.

Create one paid user:
- contact@digitalbridgebacau.com

Add the alias:
- contact@digitalbridgebacau.ro

Optional later aliases:
- constantin@digitalbridgebacau.com
- sales@digitalbridgebacau.com
- info@digitalbridgebacau.com

Do not create a separate paid user for each alias unless a separate mailbox/user is genuinely required.

Google's guide: https://knowledge.workspace.google.com/admin/domains/add-a-user-alias-domain-or-secondary-domain

## 5. DNS and Gmail activation
For each domain added to Workspace:
1. In Google Admin, follow the domain verification wizard.
2. Copy the exact TXT verification value Google generates. Add it as a TXT record in the domain's DNS panel. Never guess or reuse a verification token.
3. After Google verifies ownership, configure Gmail delivery using the MX value and exact settings shown by Google's current setup guide. Google's current guide lists smtp.google.com with priority 1 for the new single-record setup; follow the wizard and registrar format.
4. Remove conflicting/obsolete MX records only after checking whether any existing mail service uses them.
5. Activate Gmail in Admin Console.
6. Allow DNS propagation; Google says MX recognition can take up to 72 hours.

Google verification: https://knowledge.workspace.google.com/admin/domains/verify-your-domain-for-google-workspace
Google MX setup: https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace

## 6. Email authentication
For each sending domain, configure:
- SPF: if Google Workspace is the only sender, Google's documented TXT value is: v=spf1 include:_spf.google.com ~all
- DKIM: generate a key in Google Admin for the selected domain, publish the exact TXT record Google supplies, then turn on authentication.
- DMARC: start with a monitoring policy such as p=none and a monitored reporting address; review reports before moving to quarantine or reject.

Do not publish multiple SPF records at the same domain. If a website host, CRM or newsletter service sends mail, include it correctly in one SPF policy before enforcing stricter DMARC.

Google SPF: https://knowledge.workspace.google.com/admin/security/set-up-spf
Google DKIM: https://knowledge.workspace.google.com/admin/security/set-up-dkim
Google authentication overview: https://knowledge.workspace.google.com/admin/security/about-authentication-methods

## 7. Gmail send-as and tests
1. In Gmail, add contact@digitalbridgebacau.ro as a send-as address if Google has not automatically made it available.
2. Set the preferred From address and reply-to address.
3. Send a test from an external mailbox to each address.
4. Reply from each address to Gmail, Outlook and another external provider.
5. Inspect message headers for SPF=PASS, DKIM=PASS and DMARC alignment.
6. Test contact forms separately; never let a website form spoof the domain's From address.

## 8. Website
- Keep the existing GitHub Pages site hosted at its current address until the domain is registered.
- After registration, point the .com domain to the chosen website hosting using the hosting provider's exact DNS instructions.
- Configure HTTPS and test www/non-www redirects.
- Point the .ro domain to the Romanian site or redirect it to the relevant Romanian landing page.
- Keep email MX/TXT records intact when configuring website A/AAAA/CNAME records.

## 9. Launch gate
Do not put the new email address on public websites, proposals or business cards until:
- Both domains are registered in the correct owner's name.
- Google Workspace is active.
- Both addresses receive and send successfully.
- SPF, DKIM and DMARC are checked.
- The website and contact form are tested.
