const NYC_SCRIPT_BASE = document.currentScript?.src || document.baseURI;
const ALL_LANGS = ["en", "ro", "de"];
  const STORAGE_KEY_LANG = "nyc_preferred_lang_v2";
  const STORAGE_KEY_POSTS = "nyc_pastor_custom_posts_v1";

  // ==================== CENTRAL SITE CONFIG ====================
  // Paste your external service URLs here whenever ready.
  // Empty URLs fall back cleanly to the working contact form (zero dead links).
  const SITE_CONFIG = {
    formspreeEndpoint: "https://formspree.io/f/mrpkerqd",   // Active Formspree endpoint (submissions saved in dashboard + email)
    bookingIntroUrl: "https://cal.com/constantin-draghiciu-wd5dew/15min",     // Cal.com link for Free Intro Call (15 min)
    bookingOneOnOneUrl: "https://cal.com/constantin-draghiciu-wd5dew/30min",  // Cal.com link for One-on-One Session (30 min)
    newsletterActionUrl: "", // Optional MailerLite / Formspree endpoint for newsletter signups
    substackUrl: "https://dandraghiciu.substack.com"          // Substack publication URL
  };
  const FORMSPREE_ENDPOINT = SITE_CONFIG.formspreeEndpoint;
  const CAL_BOOKING_URL = SITE_CONFIG.bookingIntroUrl;

  const TRANSLATIONS = {
    en: {
      pageTitle: "\"What Remains Sacred\" — Honest conversations about faith and doubt",
      pageDesc: "A judgment-free space for people who outgrew rigid religion but not their questions. Small online circles and one-on-one conversations with Constantin Daniel Ziegler, M.A. Theology.",
      navHow: "How it works",
      navAbout: "About",
      navDaily: "Daily",
      navFaq: "FAQ",
      navContact: "Get in touch",
      heroEyebrow: "For seekers, doubters and the spiritually unaffiliated",
      heroTitle: "You outgrew the institution. <em>Not the questions.</em>",
      heroLead: "\"What Remains Sacred\" is a calm, judgment-free space to talk honestly about faith, doubt and meaning — in small online circles or one-on-one, with a theologian who has spent two decades listening to people.",
      heroCtaPrimary: "Book a free intro call",
      heroCtaSecondary: "Try Not Your Bible Chat ↗",
      trust1: "<b>20+ years</b>pastoral conversations",
      trust2: "<b>M.A. Theology</b>Friedensau, Germany",
      trust3: "<b>EN · DE · RO</b>US &amp; European time zones",
      heroBadgeRole: "Founder · Theologian",
      howEyebrow: "How it works",
      howTitle: "Room to think out loud — without anyone telling you what to conclude.",
      howLead: "Whether you still believe, no longer believe, or aren't sure what you believe, you're welcome as you are.",
      how1Title: "Start with a conversation",
      how1Desc: "A free 20-minute intro call to hear what brought you here and see if this is a good fit. No pressure, no follow-up guilt.",
      how2Title: "Join a small circle",
      how2Desc: "Groups of 8–12 people meet weekly on Zoom, scheduled for US and European time zones. Honest questions, moderated with care.",
      how3Title: "Go deeper one-on-one",
      how3Desc: "Private sessions for questions you'd rather not bring to a group — deconstruction, grief, doubt, Scripture, or finding your footing again.",
      btnReadBlog: "Read on Substack / Blog ↗",
      nlEyebrow: "Newsletter",
      nlTitle: "Get the reflections by email.",
      nlLead: "One honest note per week — no spam, no preaching, unsubscribe in one click.",
      nlPlaceholder: "you@example.com",
      nlBtn: "Subscribe",
      nlSending: "Subscribing…",
      nlInvalid: "Please enter a valid email address.",
      nlSuccess: "You're on the list! Watch your inbox for the next reflection.",
      nlError: "Could not subscribe right now. Please try again.",
      nlPrivacy: "Zero ad trackers. See our <a href=\"confidentialitate.html\">privacy notice</a>.",
      calBtnLabel: "Schedule free intro call (Cal.com) ↗",
      footTerms: "Terms & Refunds",
      aboutEyebrow: "About the founder",
      aboutCred1: "M.A. Theology, Friedensau",
      aboutCred2: "20+ years pastoral work",
      aboutP1: "In our increasingly secularized society, I have met and continue to meet people who haven't lost their need for meaning — only their patience with institutions that offer neither satisfactory answers nor solutions.",
      aboutP2: "\"What Remains Sacred\" is my answer to that: a place that takes people seriously with a smile on its face. You don't need to agree with me, believe what I believe, or stay any longer than is useful to you.",
      aboutQuote: "“If an institution can't survive a good joke about itself, it probably takes itself far too seriously. Here we laugh at rigidity — while taking people seriously.”",
      dailyEyebrow: "Daily Devotional",
      dailyTitle: "Daily reflections",
      dailyLead: "Short notes, honest observations, and coffee-break self-irony by Constantin Daniel Ziegler.",
      dailyBadgeToday: "Today's Note",
      dailyBadgeArchive: "Archive",
      postAuthor: "Constantin Daniel Ziegler",
      btnNewPost: "+ New post",
      composerHeading: "Publish a new reflection",
      composerHint: "Posts saved here appear immediately in this browser; export the JSON to add them permanently to the site.",
      lblPostDate: "Date",
      lblPostTitle: "Title",
      lblPostBody: "Reflection",
      btnPublishPost: "Publish post",
      btnExportSnippet: "Export JSON",
      btnDeletePost: "Delete",
      composerPublished: "Published locally!",
      shareHashtags: "#WhatRemainsSacred #HonestFaith #DailyReflection",
      footDaily: "Daily devotional",
      belEyebrow: "Where we stand",
      belTitle: "Our statement of faith is short.",
      belLead: "We have convictions. We just don't make them an entry requirement.",
      bel1: "<b>God</b><span>We believe. Please don't patronize us — we won't patronize you.</span>",
      bel2: "<b>Jesus</b><span>Our hero. Even if he's not yours.</span>",
      bel3: "<b>The Bible</b><span>Read in context, with honesty. It wasn't written <i>to</i> you — but it is still relevant.</span>",
      bel4: "<b>Doubt</b><span>Welcome here. Often it's where the real conversation starts.</span>",
      bel5: "<b>The Church</b><span>If you get involved, we might have one.</span>",
      faqEyebrow: "Questions",
      faqTitle: "Frequently asked",
      q1: "Do I have to be religious to join?",
      a1: "No. Circles include believers, former believers, agnostics and atheists. The only expectation is that you listen to others with the same respect you'd want.",
      q2: "Is this therapy?",
      a2: "No. These are spiritual and pastoral conversations, not psychotherapy or medical treatment. If you're dealing with a mental-health condition, please also work with a licensed professional. If you are in crisis in the US, call or text 988; in Europe, call 112.",
      q3: "Why is it called \"What Remains Sacred\"?",
      a3: "Because it doesn't belong to any religion, doesn't tell you how to live, and you can leave anytime without anyone trying to win you back.",
      q4: "Is this satire, or do you actually care?",
      a4: "Both. We poke fun at institutions that take themselves too seriously, and we are completely serious about listening to people well.",
      q5: "How do the circles work across time zones?",
      a5: "Circles are grouped by region (US Eastern, Central, Mountain, Pacific and Europe). After you sign up, you'll be matched to a group and receive the Zoom link by email.",
      q6: "How can I help?",
      a6: "The biggest help is sharing this space with someone who could use an honest, judgment-free conversation, joining the discussions, or reaching out through the form below if you'd like to get involved, support the project, or collaborate.",
      contactEyebrow: "Get in touch",
      contactTitle: "Start with a free conversation.",
      contactLead: "Tell me a little about yourself and what you're interested in. I'll reply personally within two working days.",
      cp1: "<b>Free intro call</b>20 minutes, no commitment",
      cp2: "<b>Languages</b>English, Deutsch, Română",
      cp3: "<b>Time zones</b>US Eastern to Pacific, and Europe",
      lblName: "Full name",
      lblEmail: "Email",
      lblZone: "Time zone",
      zones: {
        cet: "Central Europe (CET)",
        eet: "Eastern Europe (EET)",
        other: "Other"
      },
      defaultZone: "US Eastern (ET)",
      lblInterest: "I'm interested in",
      interests: {
        intro: "Free intro call",
        circle: "Small Circle",
        oneonone: "One-on-One session",
        curious: "Just curious"
      },
      lblMessage: "Anything you'd like me to know? <span style=\"font-weight:400;color:var(--muted)\">(optional)</span>",
      btnSubmit: "Send message",
      btnSending: "Sending…",
      formInvalid: "Please enter your name and a valid email address.",
      formSuccess: "Thank you — your message is on its way. I'll reply within two working days.",
      formError: "Something went wrong. Please try again, or message me on Instagram.",
      formPrivacy: "Your details are used only to reply to you. See the <a href=\"confidentialitate.html\">privacy notice</a>.",
      footTagline: "Honest conversations about faith and doubt.<br />Founded by Constantin Daniel Ziegler.",
      footFaq: "FAQ",
      footPrivacy: "Privacy",
      footDisclaimer: "\"What Remains Sacred\" offers spiritual and pastoral conversation. It is not a licensed counseling, psychotherapy or medical service and does not diagnose or treat any condition. If you are in crisis, call or text 988 (US) or 112 (EU). © {year} Constantin Daniel Ziegler."
    },

    ro: {
      pageTitle: "\"What Remains Sacred\" — Conversații oneste despre credință și îndoială",
      pageDesc: "Un spațiu fără judecată pentru oamenii care au depășit religia rigidă, dar nu și întrebările. Cercuri online restrânse și conversații unu-la-unu cu Constantin Daniel Ziegler, M.A. Teologie.",
      navHow: "Cum funcționează",
      navAbout: "Despre",
      navDaily: "Devoțional",
      navFaq: "Întrebări",
      navContact: "Scrie-mi",
      heroEyebrow: "Pentru căutători, sceptici și cei neafiliați religios",
      heroTitle: "Ai depășit instituția. <em>Nu și întrebările.</em>",
      heroLead: "\"What Remains Sacred\" este un spațiu calm, fără judecată, în care poți vorbi deschis despre credință, îndoială și sens — în cercuri online restrânse sau unu-la-unu, cu un teolog care ascultă oameni de peste două decenii.",
      heroCtaPrimary: "Programează o discuție gratuită",
      heroCtaSecondary: "Încearcă Not Your Bible Chat ↗",
      trust1: "<b>20+ ani</b>conversații pastorale",
      trust2: "<b>M.A. Teologie</b>Friedensau, Germania",
      trust3: "<b>RO · EN · DE</b>Fusuri orare Europa și SUA",
      heroBadgeRole: "Fondator · Teolog",
      howEyebrow: "Cum funcționează",
      howTitle: "Loc să gândești cu voce tare — fără să-ți spună cineva la ce concluzie să ajungi.",
      howLead: "Indiferent dacă încă mai crezi, nu mai crezi sau nu ești sigur ce crezi, ești binevenit exact așa cum ești.",
      how1Title: "Începe cu o conversație",
      how1Desc: "O discuție introductivă gratuită de 20 de minute, ca să aflu ce te-a adus aici și să vedem dacă ți se potrivește. Fără presiune, fără reproșuri.",
      how2Title: "Intră într-un cerc restrâns",
      how2Desc: "Grupuri de 8–12 persoane se întâlnesc săptămânal pe Zoom, programate pentru fusurile orare din Europa și SUA. Întrebări sincere, moderate cu grijă.",
      how3Title: "Mergi mai profund unu-la-unu",
      how3Desc: "Sesiuni private pentru întrebările pe care preferi să nu le aduci într-un grup — deconstrucție, durere, îndoială, Scriptură sau regăsirea echilibrului.",
      btnReadBlog: "Citește pe Substack / Blog ↗",
      nlEyebrow: "Newsletter",
      nlTitle: "Primește reflecțiile direct pe email.",
      nlLead: "O notă sinceră pe săptămână — fără spam, fără predici, dezabonare cu 1 clic.",
      nlPlaceholder: "adresa@exemplu.ro",
      nlBtn: "Mă abonez",
      nlSending: "Se trimite…",
      nlInvalid: "Te rog să introduci o adresă de email validă.",
      nlSuccess: "Ești pe listă! Vei primi următoarele reflecții direct pe email.",
      nlError: "Nu s-a putut face abonarea acum. Te rog să încerci din nou.",
      nlPrivacy: "Fără trackere de publicitate. Vezi <a href=\"confidentialitate.html\">politica de confidențialitate</a>.",
      calBtnLabel: "Programează direct discuția gratuită (Cal.com) ↗",
      footTerms: "Termeni și rambursare",
      aboutEyebrow: "Despre fondator",
      aboutCred1: "M.A. Teologie, Friedensau",
      aboutCred2: "20+ ani de consiliere pastorală",
      aboutP1: "În societatea noastră tot mai secularizată am întâlnit și continui să întâlnesc oameni care nu și-au pierdut nevoia de sens — ci doar răbdarea față de instituțiile care nu oferă nici răspunsuri, nici soluții satisfăcătoare.",
      aboutP2: "\"What Remains Sacred\" este răspunsul meu la asta: un loc care ia oamenii în serios cu zâmbetul pe buze. Nu trebuie să fii de acord cu mine, să crezi ce cred eu sau să rămâi mai mult decât îți este de folos.",
      aboutQuote: "„Dacă o instituție nu poate supraviețui unei glume bune despre ea însăși, probabil se ia mult prea în serios. Aici râdem de rigiditate — dar luăm oamenii în serios.”",
      dailyEyebrow: "Devoțional zilnic",
      dailyTitle: "Rubrica zilnică",
      dailyLead: "Note scurte, observații optimiste și autoironie la cafea, semnate Constantin Daniel Ziegler.",
      dailyBadgeToday: "Nota zilei",
      dailyBadgeArchive: "Arhivă",
      postAuthor: "Constantin Daniel Ziegler",
      btnNewPost: "+ Postare nouă",
      composerHeading: "Publică un devoțional nou",
      composerHint: "Postările salvate aici apar imediat în acest browser; exportă codul JSON pentru a le adăuga permanent în site.",
      lblPostDate: "Data",
      lblPostTitle: "Titlu",
      lblPostBody: "Text",
      btnPublishPost: "Publică postarea",
      btnExportSnippet: "Exportă JSON",
      btnDeletePost: "Șterge",
      composerPublished: "Publicat local!",
      shareHashtags: "#WhatRemainsSacred #CredintaOnesta #DevotionalZilnic",
      footDaily: "Devoțional zilnic",
      belEyebrow: "Unde ne situăm",
      belTitle: "Mărturisirea noastră de credință e scurtă.",
      belLead: "Avem convingeri. Doar că nu le transformăm într-o condiție de intrare.",
      bel1: "<b>Dumnezeu</b><span>Noi credem. Te rugăm să nu ne privești de sus — nici noi nu o vom face.</span>",
      bel2: "<b>Isus</b><span>Eroul nostru. Chiar dacă nu e al tău.</span>",
      bel3: "<b>Biblia</b><span>Citită în context, cu onestitate. Nu a fost scrisă <i>către</i> tine — dar e încă relevantă.</span>",
      bel4: "<b>Îndoiala</b><span>Binevenită aici. Adesea este locul de unde începe conversația adevărată.</span>",
      bel5: "<b>Biserica</b><span>Dacă te implici, s-ar putea chiar să avem una.</span>",
      faqEyebrow: "Întrebări",
      faqTitle: "Întrebări frecvente",
      q1: "Trebuie să fiu religios ca să mă alătur?",
      a1: "Nu. În cercuri participă credincioși, foști credincioși, agnostici și atei. Singura așteptare este să îi asculți pe ceilalți cu același respect pe care ți-l dorești și tu.",
      q2: "Este terapie?",
      a2: "Nu. Acestea sunt conversații spirituale și pastorale, nu psihoterapie sau tratament medical. Dacă te confrunți cu o problemă de sănătate mintală, te rog să lucrezi și cu un specialist autorizat. Dacă ești într-o situație de criză, sună la 112 (Europa) sau la 988 (SUA).",
      q3: "De ce se numește \"What Remains Sacred\"?",
      a3: "Pentru că nu aparține niciunei religii, nu îți dictează cum să trăiești și poți pleca oricând fără ca cineva să încerce să te convingă să revii.",
      q4: "E satiră sau chiar vă pasă?",
      a4: "Ambele. Facem haz de instituțiile care se iau prea în serios, dar suntem cât se poate de serioși când vine vorba să ascultăm cu adevărat oamenii.",
      q5: "Cum funcționează cercurile pe fusuri orare diferite?",
      a5: "Cercurile sunt organizate pe regiuni (Europa și fusurile orare din SUA: Eastern, Central, Mountain, Pacific). După înscriere, vei fi repartizat într-un grup și vei primi linkul de Zoom pe email.",
      q6: "Cum pot fi de ajutor?",
      a6: "Cel mai mare ajutor este să dai mai departe proiectul cuiva care are nevoie de un spațiu sigur pentru întrebări oneste, să participi la conversații sau să îmi scrii prin formular dacă vrei să te implici, să susții proiectul ori să colaborăm.",
      contactEyebrow: "Contact",
      contactTitle: "Începe cu o conversație gratuită.",
      contactLead: "Spune-mi câteva cuvinte despre tine și ce te interesează. Îți voi răspunde personal în cel mult două zile lucrătoare.",
      cp1: "<b>Discuție introductivă gratuită</b>20 de minute, fără obligații",
      cp2: "<b>Limbi</b>Română, English, Deutsch",
      cp3: "<b>Fusuri orare</b>Europa și SUA (Eastern – Pacific)",
      lblName: "Nume complet",
      lblEmail: "Email",
      lblZone: "Fus orar",
      zones: {
        cet: "Europa Centrală (CET)",
        eet: "România / Europa de Est (EET)",
        other: "Alt fus orar"
      },
      defaultZone: "Eastern Europe (EET)",
      lblInterest: "Mă interesează",
      interests: {
        intro: "Discuție introductivă gratuită",
        circle: "Cerc restrâns",
        oneonone: "Sesiune unu-la-unu",
        curious: "Doar din curiozitate"
      },
      lblMessage: "Este ceva ce ai vrea să știu? <span style=\"font-weight:400;color:var(--muted)\">(opțional)</span>",
      btnSubmit: "Trimite mesajul",
      btnSending: "Se trimite…",
      formInvalid: "Te rog să introduci numele și o adresă de email validă.",
      formSuccess: "Mulțumesc — mesajul tău a fost trimis. Îți voi răspunde în cel mult două zile lucrătoare.",
      formError: "A apărut o eroare. Te rog să încerci din nou sau să îmi scrii pe Instagram.",
      formPrivacy: "Datele tale sunt folosite exclusiv pentru a-ți răspunde. Vezi <a href=\"confidentialitate.html\">politica de confidențialitate</a>.",
      footTagline: "Conversații oneste despre credință și îndoială.<br />Fondat de Constantin Daniel Ziegler.",
      footFaq: "Întrebări",
      footPrivacy: "Confidențialitate",
      footDisclaimer: "\"What Remains Sacred\" oferă conversații spirituale și pastorale. Nu reprezintă consiliere psihologică autorizată, psihoterapie sau servicii medicale și nu diagnostichează ori tratează afecțiuni. Dacă ești într-o situație de criză, sună la 112 (UE) sau 988 (SUA). © {year} Constantin Daniel Ziegler."
    },

    de: {
      pageTitle: "\"What Remains Sacred\" — Ehrliche Gespräche über Glaube und Zweifel",
      pageDesc: "Ein urteilsfreier Raum für Menschen, die aus starrer Religion herausgewachsen sind – nicht aber aus ihren Fragen. Kleine Online-Kreise und Einzelgespräche mit Constantin Daniel Ziegler, M.A. Theologie.",
      navHow: "So funktioniert's",
      navAbout: "Über mich",
      navDaily: "Impulse",
      navFaq: "FAQ",
      navContact: "Kontakt",
      heroEyebrow: "Für Suchende, Zweifelnde und konfessionsfreie Menschen",
      heroTitle: "Du bist aus der Institution herausgewachsen. <em>Nicht aus den Fragen.</em>",
      heroLead: "\"What Remains Sacred\" ist ein ruhiger, urteilsfreier Raum, um ehrlich über Glaube, Zweifel und Sinn zu sprechen — in kleinen Online-Kreisen oder im Einzelgespräch, mit einem Theologen, der Menschen seit zwei Jahrzehnten zuhört.",
      heroCtaPrimary: "Kostenloses Kennenlerngespräch",
      heroCtaSecondary: "Not Your Bible Chat testen ↗",
      trust1: "<b>20+ Jahre</b>Seelsorge &amp; Gespräche",
      trust2: "<b>M.A. Theologie</b>Friedensau, Deutschland",
      trust3: "<b>DE · EN · RO</b>Europäische &amp; US-Zeitzonen",
      heroBadgeRole: "Gründer · Theologe",
      howEyebrow: "So funktioniert's",
      howTitle: "Raum zum lauten Nachdenken — ohne dass dir jemand vorgibt, was du glauben sollst.",
      howLead: "Ob du noch glaubst, nicht mehr glaubst oder gar nicht sicher bist, was du glaubst — du bist willkommen, so wie du bist.",
      how1Title: "Mit einem Gespräch beginnen",
      how1Desc: "Ein kostenloses 20-minütiges Kennenlerngespräch, um zu hören, was dich herführt, und zu schauen, ob es passt. Kein Druck, kein schlechtes Gewissen.",
      how2Title: "Einem kleinen Kreis beitreten",
      how2Desc: "Gruppen von 8–12 Menschen treffen sich wöchentlich über Zoom, abgestimmt auf europäische und US-Zeitzonen. Ehrliche Fragen, achtsam moderiert.",
      how3Title: "Im Einzelgespräch tiefer gehen",
      how3Desc: "Vertrauliche Gespräche für Fragen, die du lieber nicht in einer Gruppe teilst — Dekonstruktion, Trauer, Zweifel, die Bibel oder das Wiederfinden von Halt.",
      btnReadBlog: "Auf Substack / Blog lesen ↗",
      nlEyebrow: "Newsletter",
      nlTitle: "Impulse direkt per E-Mail erhalten.",
      nlLead: "Ein ehrlicher Gedanke pro Woche — kein Spam, kein Predigen, jederzeit mit 1 Klick abmeldbar.",
      nlPlaceholder: "du@beispiel.de",
      nlBtn: "Abonnieren",
      nlSending: "Wird gesendet…",
      nlInvalid: "Bitte gib eine gültige E-Mail-Adresse ein.",
      nlSuccess: "Du bist dabei! Der nächste Impuls kommt direkt in dein Postfach.",
      nlError: "Anmeldung gerade nicht möglich. Bitte versuche es erneut.",
      nlPrivacy: "Keine Werbe-Tracker. Siehe <a href=\"confidentialitate.html\">Datenschutzhinweis</a>.",
      calBtnLabel: "Kennenlerngespräch direkt buchen (Cal.com) ↗",
      footTerms: "AGB & Erstattung",
      aboutEyebrow: "Über den Gründer",
      aboutCred1: "M.A. Theologie, Friedensau",
      aboutCred2: "20+ Jahre Seelsorge",
      aboutP1: "In unserer zunehmend säkularisierten Gesellschaft bin ich immer wieder Menschen begegnet — und begegne ihnen weiterhin —, die nicht ihre Sehnsucht nach Sinn verloren haben, sondern nur die Geduld mit Institutionen, die weder zufriedenstellende Antworten noch Lösungen bieten.",
      aboutP2: "\"What Remains Sacred\" ist meine Antwort darauf: ein Ort, der Menschen ernst nimmt — mit einem Lächeln auf den Lippen. Du musst nicht meiner Meinung sein, nicht glauben, was ich glaube, und nicht länger bleiben, als es dir gut tut.",
      aboutQuote: "„Wenn eine Institution einen guten Witz über sich selbst nicht aushält, nimmt sie sich wahrscheinlich viel zu ernst. Hier lachen wir über Starrheit — und nehmen Menschen ernst.“",
      dailyEyebrow: "Täglicher Impuls",
      dailyTitle: "Tägliche Kolumne",
      dailyLead: "Kurze Notizen, optimistische Beobachtungen und Selbstironie zum Kaffee von Constantin Daniel Ziegler.",
      dailyBadgeToday: "Notiz des Tages",
      dailyBadgeArchive: "Archiv",
      postAuthor: "Constantin Daniel Ziegler",
      btnNewPost: "+ Neuer Beitrag",
      composerHeading: "Neuen Impuls veröffentlichen",
      composerHint: "Beiträge erscheinen sofort in diesem Browser; exportiere das JSON, um sie dauerhaft in die Seite einzubauen.",
      lblPostDate: "Datum",
      lblPostTitle: "Titel",
      lblPostBody: "Text",
      btnPublishPost: "Beitrag veröffentlichen",
      btnExportSnippet: "JSON exportieren",
      btnDeletePost: "Löschen",
      composerPublished: "Lokal veröffentlicht!",
      shareHashtags: "#WhatRemainsSacred #EhrlicherGlaube #Tagesimpuls",
      footDaily: "Tägliche Impulse",
      belEyebrow: "Wofür wir stehen",
      belTitle: "Unser Glaubensbekenntnis ist kurz.",
      belLead: "Wir haben Überzeugungen. Wir machen sie nur nicht zur Eintrittskarte.",
      bel1: "<b>Gott</b><span>Wir glauben. Bitte behandle uns nicht von oben herab — wir tun es auch nicht.</span>",
      bel2: "<b>Jesus</b><span>Unser Vorbild. Auch wenn er nicht deins ist.</span>",
      bel3: "<b>Die Bibel</b><span>Im Kontext und ehrlich gelesen. Sie wurde nicht <i>an</i> dich geschrieben — aber sie ist noch immer relevant.</span>",
      bel4: "<b>Zweifel</b><span>Hier willkommen. Oft beginnt genau dort das eigentliche Gespräch.</span>",
      bel5: "<b>Die Kirche</b><span>Wenn du dich einbringst, haben wir vielleicht eine.</span>",
      faqEyebrow: "Fragen",
      faqTitle: "Häufige Fragen",
      q1: "Muss ich religiös sein, um mitzumachen?",
      a1: "Nein. In den Kreisen treffen sich Gläubige, ehemalige Gläubige, Agnostiker und Atheisten. Die einzige Erwartung ist, anderen mit dem gleichen Respekt zuzuhören, den du dir selbst wünschst.",
      q2: "Ist das eine Therapie?",
      a2: "Nein. Dies sind spirituelle und seelsorgerliche Gespräche, keine Psychotherapie und keine medizinische Behandlung. Wenn du mit einer psychischen Erkrankung kämpfst, wende dich bitte auch an approbierte Fachkräfte. In einer akuten Krise erreichst du in Europa die 112 (TelefonSeelsorge in Deutschland: 0800 111 0 111) und in den USA die 988.",
      q3: "Warum heißt es \"What Remains Sacred\"?",
      a3: "Weil es keiner Religion angehört, dir nicht vorschreibt, wie du leben sollst, und du jederzeit gehen kannst, ohne dass jemand versucht, dich zurückzuholen.",
      q4: "Ist das Satire, oder meint ihr das wirklich ernst?",
      a4: "Beides. Wir nehmen Institutionen aufs Korn, die sich selbst zu ernst nehmen — und meinen es vollkommen ernst damit, Menschen gut zuzuhören.",
      q5: "Wie funktionieren die Kreise über verschiedene Zeitzonen hinweg?",
      a5: "Die Kreise werden nach Regionen eingeteilt (Europa sowie US Eastern, Central, Mountain und Pacific). Nach deiner Anmeldung ordnen wir dich einer passenden Gruppe zu und senden dir den Zoom-Link per E-Mail.",
      q6: "Wie kann ich helfen?",
      a6: "Die größte Hilfe ist, diesen Raum mit jemandem zu teilen, der sich ehrliche Gespräche ohne Verurteilung wünscht, an den Diskussionen teilzunehmen oder mir über das Formular unten zu schreiben, wenn du dich einbringen, das Projekt unterstützen oder mitwirken möchtest.",
      contactEyebrow: "Kontakt",
      contactTitle: "Starte mit einem kostenlosen Gespräch.",
      contactLead: "Erzähl mir kurz von dir und wofür du dich interessierst. Ich antworte dir persönlich innerhalb von zwei Werktagen.",
      cp1: "<b>Kostenloses Kennenlerngespräch</b>20 Minuten, unverbindlich",
      cp2: "<b>Sprachen</b>Deutsch, English, Română",
      cp3: "<b>Zeitzonen</b>Europa und USA (Eastern bis Pacific)",
      lblName: "Vollständiger Name",
      lblEmail: "E-Mail",
      lblZone: "Zeitzone",
      zones: {
        cet: "Mitteleuropa (MEZ / CET)",
        eet: "Osteuropa (OEZ / EET)",
        other: "Andere Zeitzone"
      },
      defaultZone: "Central Europe (CET)",
      lblInterest: "Ich interessiere mich für",
      interests: {
        intro: "Kostenloses Kennenlerngespräch",
        circle: "Kleiner Kreis",
        oneonone: "Einzelgespräch",
        curious: "Einfach nur neugierig"
      },
      lblMessage: "Gibt es etwas, das ich wissen sollte? <span style=\"font-weight:400;color:var(--muted)\">(optional)</span>",
      btnSubmit: "Nachricht senden",
      btnSending: "Wird gesendet…",
      formInvalid: "Bitte gib deinen Namen und eine gültige E-Mail-Adresse ein.",
      formSuccess: "Vielen Dank — deine Nachricht ist unterwegs. Ich antworte innerhalb von zwei Werktagen.",
      formError: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreib mir auf Instagram.",
      formPrivacy: "Deine Angaben werden ausschließlich verwendet, um dir zu antworten. Siehe <a href=\"confidentialitate.html\">Datenschutzhinweis</a>.",
      footTagline: "Ehrliche Gespräche über Glaube und Zweifel.<br />Gegründet von Constantin Daniel Ziegler.",
      footFaq: "FAQ",
      footPrivacy: "Datenschutz",
      footDisclaimer: "\"What Remains Sacred\" bietet spirituelle und seelsorgerliche Gespräche an. Es handelt sich nicht um zugelassene psychologische Beratung, Psychotherapie oder medizinische Behandlung und es werden keine Diagnosen oder Therapien gestellt. In einer Krise wende dich an die 112 (EU) oder 988 (USA). © {year} Constantin Daniel Ziegler."
    }
  };

  let currentLang = "en";
  let userPickedZone = false;
  const currentYear = new Date().getFullYear();

  const LEGACY_LANG_KEY = "nyc_lang";
  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      localStorage.setItem(LEGACY_LANG_KEY, lang);
    } catch (_) {}
  }
  function getPageLang() {
    const attr = (document.documentElement.dataset.pageLang || "").toLowerCase();
    if (ALL_LANGS.includes(attr)) return attr;
    const p = location.pathname || "";
    if (/\/ro(\/|$)/.test(p)) return "ro";
    if (/\/de(\/|$)/.test(p)) return "de";
    return null;
  }

  function localizedUrlFor(targetLang) {
    if (location.protocol !== "http:" && location.protocol !== "https:") return null;
    const baseHref = new URL("./", NYC_SCRIPT_BASE).pathname; // e.g. "/not-your-church/" or "/"
    const curPath = location.pathname;
    if (!curPath.startsWith(baseHref)) return null;
    let rel = curPath.slice(baseHref.length).replace(/^(?:ro|de)\//, "");
    if (rel === "index.html") rel = "";
    const prefix = targetLang === "en" ? "" : `${targetLang}/`;
    return `${baseHref}${prefix}${rel}${location.hash || ""}`;
  }

  function detectInitialLanguage() {
    try {
      const q = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase().trim();
      if (ALL_LANGS.includes(q)) { saveLanguage(q); return q; }
    } catch (_) {}
    const pageLang = getPageLang();
    if (pageLang) {
      saveLanguage(pageLang);
      return pageLang;
    }
    try {
      const saved = (localStorage.getItem(STORAGE_KEY_LANG) || localStorage.getItem(LEGACY_LANG_KEY) || "").toLowerCase().trim();
      if (ALL_LANGS.includes(saved)) return saved;
    } catch (_) {}
    const navLang = (navigator.language || "").toLowerCase();
    if (navLang.startsWith("ro")) return "ro";
    if (navLang.startsWith("de")) return "de";
    return "en";
  }

  function applyLanguage(lang) {
    currentLang = ALL_LANGS.includes(lang) ? lang : "en";
    const t = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.pageDesc);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    const inSubdir = /\/(about|how|daily|faq|contact)(\/|$)/.test(location.pathname || "");
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) {
        let htmlVal = t[key];
        if (inSubdir) {
          htmlVal = htmlVal.replace(/href="(confidentialitate\.html|termeni\.html)"/g, 'href="../$1"');
        }
        el.innerHTML = htmlVal;
      }
    });

    document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
      const items = t[ul.dataset.i18nList];
      if (!Array.isArray(items)) return;
      ul.innerHTML = "";
      items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
    });

    const zoneSelect = document.getElementById("connectZone");
    if (zoneSelect) {
      zoneSelect.querySelectorAll("option[data-zone-key]").forEach((opt) => {
        const k = opt.dataset.zoneKey;
        if (t.zones[k]) opt.textContent = t.zones[k];
      });
      if (!userPickedZone) {
        zoneSelect.value = t.defaultZone;
      }
    }

    const interestSelect = document.getElementById("connectInterest");
    if (interestSelect) {
      Array.from(interestSelect.options).forEach((opt) => {
        if (t.interests[opt.value]) opt.textContent = t.interests[opt.value];
      });
    }

    const disclaimerEl = document.getElementById("footDisclaimer");
    if (disclaimerEl) {
      disclaimerEl.textContent = t.footDisclaimer.replace("{year}", String(currentYear));
    }

    const nlEmail = document.getElementById("newsletterEmail");
    if (nlEmail && t.nlPlaceholder) nlEmail.placeholder = t.nlPlaceholder;
    const calLink = document.getElementById("calBookingLink");
    if (calLink && t.calBtnLabel) calLink.textContent = t.calBtnLabel;

    renderDailyPosts();
  }

  // Daily posts live in content/daily-posts.json (edit that file to add or change posts; no build step needed).
  let sharedFilePosts = [];
  async function loadSharedPostsFile() {
    if (!document.getElementById("dailyPostsList")) return; // only pages that show the posts need the file
    try {
      const res = await fetch(new URL("content/daily-posts.json", NYC_SCRIPT_BASE), { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      sharedFilePosts = Array.isArray(data.posts) ? data.posts : [];
    } catch (err) {
      console.warn("[“What Remains Sacred”] Could not load content/daily-posts.json", err);
      sharedFilePosts = [];
    }
    renderDailyPosts();
  }

  // Optional photo for a post: "image" in content/daily-posts.json is the name of a file in img/editorial/ (without .webp).
  const POST_IMAGES = ["bible", "books", "coffee", "community", "field", "forest", "friends", "healing", "journal", "library", "morning", "mountain", "ocean", "podcast", "rain", "stars", "study", "sunrise", "talk"];
  function postImageHtml(key) {
    if (!POST_IMAGES.includes(key)) return "";
    const src = new URL(`img/editorial/${key}.webp`, NYC_SCRIPT_BASE).href;
    return `<div class="daily-thumb"><img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" /></div>`;
  }

  // A post body can be a plain string or a list of paragraphs (each list item = one paragraph).
  function joinParagraphs(v) {
    return Array.isArray(v) ? v.join("\n\n") : String(v || "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJsonList(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveJsonList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (_) {}
  }

  async function copyToClipboardSafe(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  function renderDailyPosts() {
    const t = TRANSLATIONS[currentLang];
    const custom = loadJsonList(STORAGE_KEY_POSTS);
    const list = document.getElementById("dailyPostsList"); if (!list) return;
    if (!list) return;
    list.innerHTML = "";

    const normalizePost = (p, customIndex) => ({
      date: typeof p.date === "object" ? (p.date[currentLang] || p.date.en || p.date.ro || "") : (p.date || ""),
      title: typeof p.title === "object" ? (p.title[currentLang] || p.title.en || p.title.ro || "") : (p.title || ""),
      body: typeof p.body === "object" ? joinParagraphs(p.body[currentLang] || p.body.en || p.body.ro || "") : (p.body || ""),
      author: t.postAuthor,
      image: typeof p.image === "string" ? p.image : "",
      ...(typeof customIndex === "number" ? { customIndex } : {})
    });

    const normalizedCustom = custom.map((p, idx) => normalizePost(p, idx));
    const normalizedShared = sharedFilePosts.map((p) => normalizePost(p));

    const allPosts = [...normalizedCustom, ...normalizedShared];
    allPosts.forEach((post, i) => {
      const art = document.createElement("article");
      const thumb = postImageHtml(post.image);
      art.className = "daily-card" + (i === 0 ? " featured-post" : "") + (thumb ? " has-thumb" : "");
      const badge = i === 0 ? t.dailyBadgeToday : t.dailyBadgeArchive;
      art.innerHTML = `
        ${thumb}
        <div class="daily-meta">
          <span class="daily-badge">${escapeHtml(badge)}</span>
          <span>${escapeHtml(post.date)}</span>
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <p class="daily-body">${escapeHtml(post.body)}</p>
        <div class="daily-foot">
          <span>${escapeHtml(post.author || t.postAuthor)}</span>
          <div class="daily-share">
            <button type="button" class="pill-btn" data-share="Instagram">Instagram</button>
            <button type="button" class="pill-btn" data-share="TikTok">TikTok</button>
            ${typeof post.customIndex === "number" ? `<button type="button" class="pill-btn danger admin-only" data-del="${post.customIndex}">${escapeHtml(t.btnDeletePost)}</button>` : ""}
          </div>
        </div>
      `;
      art.querySelectorAll("[data-share]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const payload = `${post.title}\n\n${post.body}\n\nhttps://draghiciu75-svg.github.io/not-your-church/\n${t.shareHashtags}`;
          copyToClipboardSafe(payload);
          const orig = btn.dataset.share;
          btn.textContent = "✓";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        });
      });
      const delBtn = art.querySelector("[data-del]");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          const arr = loadJsonList(STORAGE_KEY_POSTS);
          arr.splice(Number(delBtn.dataset.del), 1);
          saveJsonList(STORAGE_KEY_POSTS, arr);
          renderDailyPosts();
        });
      }
      list.appendChild(art);
    });
  }

  // Admin Mode (?admin=1)
  if (new URLSearchParams(window.location.search).get("admin") === "1") {
    document.body.classList.add("is-admin");
  }
  document.getElementById("btnToggleComposer")?.addEventListener("click", () => {
    document.getElementById("postComposer").classList.toggle("open");
  });
  document.getElementById("btnPublishPost")?.addEventListener("click", () => {
    const date = document.getElementById("postDateInput").value || new Date().toISOString().slice(0, 10);
    const title = document.getElementById("postTitleInput").value.trim();
    const body = document.getElementById("postBodyInput").value.trim();
    if (!title || !body) return;
    const arr = loadJsonList(STORAGE_KEY_POSTS);
    arr.unshift({ date, title, body });
    saveJsonList(STORAGE_KEY_POSTS, arr);
    document.getElementById("postTitleInput").value = "";
    document.getElementById("postBodyInput").value = "";
    document.getElementById("composerStatus").textContent = TRANSLATIONS[currentLang].composerPublished;
    renderDailyPosts();
  });
  document.getElementById("btnExportSnippet")?.addEventListener("click", () => {
    const box = document.getElementById("postSnippetBox");
    box.value = JSON.stringify(loadJsonList(STORAGE_KEY_POSTS), null, 2);
    box.classList.toggle("open");
  });

  document.getElementById("connectZone")?.addEventListener("change", () => {
    userPickedZone = true;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (!ALL_LANGS.includes(lang)) return;
      saveLanguage(lang);
      const nextUrl = localizedUrlFor(lang);
      if (nextUrl && nextUrl !== `${location.pathname}${location.hash || ""}`) {
        location.href = nextUrl;
        return;
      }
      applyLanguage(lang);
      const cs = document.getElementById("connectStatus"); if (cs) cs.textContent = "";
    });
  });

  document.querySelectorAll("[data-select-interest]").forEach((link) => {
    const val = link.dataset.selectInterest;
    if (val && link.tagName === "A") {
      const href = link.getAttribute("href") || "";
      if (/contact\/?(index\.html)?$/i.test(href) && !href.includes("interest=")) {
        link.setAttribute("href", `${href}?interest=${encodeURIComponent(val)}#contact`);
      }
    }
    link.addEventListener("click", () => {
      const sel = document.getElementById("connectInterest");
      if (sel && val) sel.value = val;
    });
  });

  // Pre-select #connectInterest automatically when arriving via ?interest=circle|oneonone|intro
  try {
    const preInterest = new URLSearchParams(window.location.search).get("interest");
    const sel = document.getElementById("connectInterest");
    if (preInterest && sel && [...sel.options].some((o) => o.value === preInterest)) {
      sel.value = preInterest;
    }
  } catch (_) {}

  applyLanguage(detectInitialLanguage());

  // Wire external Booking (Cal.com) and Substack links from SITE_CONFIG
  function bindExternalLink(elId, url) {
    if (!url) return;
    const el = document.getElementById(elId);
    if (!el) return;
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.removeAttribute("data-select-interest");
    if (el.style.display === "none") el.style.display = "inline-flex";
  }
  bindExternalLink("heroIntroCta", SITE_CONFIG.bookingIntroUrl);
  bindExternalLink("btnBlogExternal", SITE_CONFIG.substackUrl);

  if (CAL_BOOKING_URL) {
    const calWrap = document.getElementById("calBookingWrap");
    const calLink = document.getElementById("calBookingLink");
    if (calWrap && calLink) {
      calLink.href = CAL_BOOKING_URL;
      calWrap.style.display = "block";
    }
  }

  // Newsletter signup handler (Substack / MailerLite / Formspree)
  const nlForm = document.getElementById("newsletterForm");
  if (nlForm) {
    nlForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = TRANSLATIONS[currentLang];
      const emailInput = document.getElementById("newsletterEmail");
      const email = (emailInput?.value || "").trim();
      const status = document.getElementById("newsletterStatus");
      const btn = document.getElementById("btnNewsletterSubmit");
      const botcheck = document.getElementById("newsletterBotcheck");

      status.className = "form-status";
      if (botcheck && botcheck.checked) {
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("error");
        status.textContent = t.nlInvalid;
        return;
      }

      if (SITE_CONFIG.substackUrl && !SITE_CONFIG.newsletterActionUrl) {
        const subUrl = SITE_CONFIG.substackUrl.replace(/\/+$/, "") + "/subscribe?email=" + encodeURIComponent(email);
        window.open(subUrl, "_blank", "noopener,noreferrer");
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
        return;
      }

      btn.disabled = true;
      btn.textContent = t.nlSending;
      status.textContent = "";
      try {
        const endpoint = SITE_CONFIG.newsletterActionUrl || FORMSPREE_ENDPOINT;
        if (!endpoint) throw new Error("Newsletter endpoint not configured");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: `"“What Remains Sacred”" — Newsletter signup (${currentLang.toUpperCase()})`,
            email,
            language: currentLang.toUpperCase(),
            source: "Newsletter box",
            page_url: location.href
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Newsletter signup failed");
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
      } catch (err) {
        console.error("[“What Remains Sacred” newsletter]", err);
        status.classList.add("error");
        status.textContent = t.nlError;
      } finally {
        btn.disabled = false;
        btn.textContent = TRANSLATIONS[currentLang].nlBtn;
      }
    });
  }

  loadSharedPostsFile();

  const form = document.getElementById("connectForm");
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const $ = (id) => document.getElementById(id);
    const t = TRANSLATIONS[currentLang];
    const name = $("connectName").value.trim();
    const email = $("connectEmail").value.trim();
    const status = $("connectStatus");
    const btn = $("btnConnectSubmit");
    const botcheck = $("connectBotcheck");

    status.className = "form-status";

    if (botcheck && botcheck.checked) {
      form.reset();
      status.classList.add("success");
      status.textContent = t.formSuccess;
      return;
    }

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.classList.add("error");
      status.textContent = t.formInvalid;
      return;
    }
    btn.disabled = true;
    btn.textContent = t.btnSending;
    status.textContent = "";
    try {
      const interestKey = $("connectInterest").value;
      const interestLabel = TRANSLATIONS.en.interests[interestKey] || interestKey;
      const timezone = $("connectZone").value;
      const message = $("connectMessage").value.trim();
      const subject = `"“What Remains Sacred”" — New inquiry (${timezone} · ${currentLang.toUpperCase()})`;

      if (!FORMSPREE_ENDPOINT) throw new Error("Formspree endpoint not configured");
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: subject,
          _replyto: email,
          name,
          email,
          language: currentLang.toUpperCase(),
          timezone,
          interest: interestLabel,
          message,
          page_url: location.href
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Formspree request failed");

      form.reset();
      userPickedZone = false;
      $("connectZone").value = t.defaultZone;
      status.classList.add("success");
      status.textContent = t.formSuccess;
    } catch (err) {
      console.error("[“What Remains Sacred” contact form]", err);
      status.classList.add("error");
      status.textContent = t.formError;
    } finally {
      btn.disabled = false;
      btn.textContent = TRANSLATIONS[currentLang].btnSubmit;
    }
  });
