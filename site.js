const NYC_SCRIPT_BASE = document.currentScript?.src || document.baseURI;
const ALL_LANGS = ["en", "ro", "de"];
  const STORAGE_KEY_LANG = "nyc_preferred_lang_v2";
  const STORAGE_KEY_POSTS = "nyc_pastor_custom_posts_v1";

  // ==================== CENTRAL SITE CONFIG ====================
  // Paste your external service URLs here whenever ready.
  // Empty URLs fall back cleanly to the working contact form (zero dead links).
  const SITE_CONFIG = {
    web3formsKey: "4a7d9765-b8ad-450d-9c22-73559e0d88c4",
    formspreeEndpoint: "https://formspree.io/f/mrpkerqd",   // Active Formspree endpoint (submissions saved in dashboard + email)
    bookingIntroUrl: "https://cal.com/constantin-draghiciu-wd5dew/15min",     // Cal.com link for Free Intro Call (15 min)
    bookingOneOnOneUrl: "https://cal.com/constantin-draghiciu-wd5dew/30min",  // Cal.com link for One-on-One Session (30 min)
    paymentCircleUrl: "",    // Stripe Payment Link or PayPal link for Small Circle ($10/mo)
    paymentOneOnOneUrl: "",  // Stripe Payment Link or PayPal link for One-on-One ($50)
    paymentPackUrl: "",      // Stripe Payment Link or PayPal link for 4-session pack ($180)
    newsletterActionUrl: "", // Optional MailerLite / Formspree endpoint for newsletter signups
    substackUrl: "https://dandraghiciu.substack.com"          // Substack publication URL
  };
  const WEB3FORMS_KEY = SITE_CONFIG.web3formsKey;
  const FORMSPREE_ENDPOINT = SITE_CONFIG.formspreeEndpoint;
  const CAL_BOOKING_URL = SITE_CONFIG.bookingIntroUrl;

  const TRANSLATIONS = {
    en: {
      pageTitle: "\"Not Your Church\" — Honest conversations about faith and doubt",
      pageDesc: "A judgment-free space for people who outgrew rigid religion but not their questions. Small online circles and one-on-one conversations with Constantin Daniel Ziegler, M.A. Theology.",
      navHow: "How it works",
      navOfferings: "Offerings",
      navAbout: "About",
      navDaily: "Daily",
      navFaq: "FAQ",
      navContact: "Get in touch",
      heroEyebrow: "For seekers, doubters and the spiritually unaffiliated",
      heroTitle: "You outgrew the institution. <em>Not the questions.</em>",
      heroLead: "\"Not Your Church\" is a calm, judgment-free space to talk honestly about faith, doubt and meaning — in small online circles or one-on-one, with a theologian who has spent two decades listening to people.",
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
      offEyebrow: "Offerings",
      offTitle: "Simple, fair pricing.",
      offLead: "The community stays free. Paid options keep the project sustainable and pay for the time that goes into every conversation.",
      off1Tag: "Free",
      off1Title: "Open Community",
      off1List: [
        "Reflections and short videos on social media",
        "Free starter questions in Not Your Bible Chat",
        "Free 20-minute intro call"
      ],
      off1Cta: "Join for free",
      off2Tag: "Most popular",
      off2Title: "Small Circle",
      off2Price: "$10 <small>/ month</small>",
      off2List: [
        "Weekly 75-minute Zoom circle (8–12 people)",
        "Private community chat between sessions",
        "Full access to Not Your Bible Chat",
        "Cancel anytime"
      ],
      off2Cta: "Reserve a spot",
      off3Tag: "Personal",
      off3Title: "One-on-One",
      off3Price: "$50 <small>/ 50 min</small>",
      off3List: [
        "Private video conversation with Constantin",
        "English, German or Romanian",
        "Package of 4 sessions: $180"
      ],
      off3Cta: "Request a session",
      offNote: "Not Your Bible Chat is an AI companion for exploring questions about Scripture and faith. It is not a person and not a substitute for professional care. <a href=\"https://draghiciu75-svg.github.io/not-your-bible-chat/\" target=\"_blank\" rel=\"noopener\">Open the app ↗</a>",
      offPackCta: "Book 4-session pack ($180) ↗",
      offLegalNote: "Spiritual &amp; pastoral conversation — not psychotherapy. Payments are processed securely via Stripe or PayPal. See our <a href=\"termeni.html\">Terms, Cancellation &amp; Refund Policy</a>.",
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
      aboutP2: "\"Not Your Church\" is my answer to that: a place that takes people seriously with a smile on its face. You don't need to agree with me, believe what I believe, or stay any longer than is useful to you.",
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
      shareHashtags: "#NotYourChurch #HonestFaith #DailyReflection",
      defaultDailyPosts: [
        { date: "December 8, 2026", title: "Religion, the Paleolithic Start-Up, and the Eternal Business of One's Own Ego", body: "There is a box-office hit of a theory making the rounds: that religion was launched sometime in the Paleolithic as a start-up with extraordinary growth potential. The founders: two mammoth hunters and a tribal chief with the airs of a visionary entrepreneur, probably already dreaming of a funding round in animal pelts. The agenda? Short and to the point: “How do we put a leash on the human species?” It passed unanimously, the minutes were chiseled onto a boulder, and rollout began the very next morning, right after breakfast.\n\nA dazzling hypothesis, truly worthy of an award for retrospective creativity, with just one tiny manufacturing defect: there is not a shred of evidence that things ever happened that way. Still, who needs evidence when you have a theory that sounds this seductive?\n\nYes, religion is a colossal force and, inevitably, it has attracted plenty of opportunists. Individuals with a morality so elastic it could be sold by the yard, who quickly discovered that other people's spirituality can become a gold mine. They packaged it, commercialized it, turned it into an instrument of power and, whenever circumstances allowed, into a full-fledged industry of fear. The soul got a price tag, salvation got a promotional offer, and voluntary giving became, in certain places, almost a technical prerequisite for entry into paradise.\n\nYet declaring religion evil because of the people who profited from it is a remarkable feat of logic — roughly on the level of banning electricity because someone invented the electric chair. By that measure, let's outlaw knives because criminals exist. And while we're doing a thorough spring cleaning, let's abolish language too: without it there would have been no grand lies, no propaganda, and above all, no campaign promises. A tragic loss for humanity, of course, though probably survivable.\n\nAt its core, religion is neither a diabolical conspiracy nor the franchise of prehistoric administrators of collective foolishness. It is the expression of an altogether persistent human need: the search for meaning, for transcendence, for an answer to the questions that do not vanish just because we invented the internet and learned how to use a smartphone.\n\nHumanity did not suddenly become interested in the mystery of existence only after the first charlatan discovered the commercial potential of the divine. Life, death, suffering, birth, the starry sky, and the question of what lies beyond our own existence needed no marketing agency to become fascinating. It is hard to picture early humans sitting peacefully in a cave, completely indifferent to all these mysteries, waiting for an inspired con artist to show up and explain that the universe also has a metaphysical dimension.\n\nYes! Antiquity does not guarantee truth. But neither does abuse define the nature of the thing abused. It comes down to that elementary, yet terribly inconvenient distinction between the tool and the hand that wields it — a detail that can quickly spoil a speech built entirely out of outrage and a handful of generous generalizations.\n\nApplying the same logic, we would have to declare science evil because it helped build weapons of mass destruction, art guilty because it adorned dictators' palaces, medicine suspect because it was used in criminal experiments, and language dangerous because it enabled manipulation and propaganda. And yet, I have still not seen a single protest march against the alphabet. Presumably, vowels and consonants have an extraordinarily effective lobby.\n\nThe fact that religion has been hijacked does not prove it was born as a scam. Rather, it proves that human beings possess an almost artistic talent for turning anything valuable into an opportunity for profit or power. And religion, precisely because it strikes a deep chord in the human soul, became an irresistible target for those who realized there is no more lucrative business than one where the customer walks in voluntarily, brings along their own anxieties, and leaves a donation on the way out.\n\nLet's not forget one detail, though: to counterfeit a banknote, there first has to be a genuine one. Nobody loses sleep printing Monopoly money. And if religion could be exploited so effectively, perhaps it is worth asking why it answers such a persistent need, rather than rushing to dismiss millennia of human experience with a joke about tribal chiefs and mammoths.\n\nAnd now comes the truly delicious part: the unintentional comedy of those standing at seemingly irreconcilable extremes.\n\nOn one side, the spiritual entrepreneurs who have exploited religion for money, influence, and power. On the other, the modern crusaders of anti-religion, who sometimes attack it with an almost religious fervor. They hold no joint meetings, share no membership dues, and if they passed each other on the sidewalk, they would probably exchange the scorn reserved for mortal enemies.\n\nAnd yet, they have something in common.\n\nOne side builds pulpits and demands obedience in the name of faith. The other builds podiums and demands applause in the name of reason. One claims a monopoly on divine truth; the other seems convinced it has received, through a still-unpublished scientific procedure, a monopoly on human intelligence.\n\nOne wants to herd the flock in the name of God. The other wants to explain to the flock that it shouldn't even believe in God. Yet beneath the costumes, props, and vocabulary lies a deeply human temptation that both camps know all too well: seeing themselves as the center of the universe.\n\nOne's own ego thus becomes the sole deity worshiped by both camps. The only difference is the décor: one adorns it with icons, the other with diplomas, Nietzsche quotes, and a few scientific charts pulled strategically out of context.\n\nLet's not generalize, though. There are believers who think freely and non-believers who display admirable intellectual humility. The problem is neither faith nor its absence, but the arrogant certainty that only one's own perspective deserves to exist.\n\nAnd honestly, if there is one show worth watching, it is this: humankind, the self-proclaimed pinnacle of intelligence, turning even the great question of God's existence into a personal vanity contest.\n\nSome loudly deny Him to polish their aura as misunderstood geniuses. Others theatrically invoke Him to gild their reputation as saints. Meanwhile, truth — if it has the misfortune of being anywhere nearby — is probably waiting in line with a ticket number in hand.\n\nAnd somewhere up Above, if God truly has the sense of humor we attribute to Him, He is probably watching the whole show with a wide smile and a bag of popcorn.\n\nBecause after so many millennia of civilization, we have achieved a remarkable feat: we have invented satellites, artificial intelligence, and telescopes capable of peering billions of light-years away, yet we are still bickering with our ideological neighbor to prove who holds the exclusive right to explain the universe.\n\nIt seems we have evolved spectacularly. Only the ego stayed back in the Paleolithic." },
        { date: "December 3, 2026", title: "Inner Peace Is Not for Sale", body: "In a world that sells you exhaustion as success, free inner peace has become the most dangerous act of sabotage against capitalism. Be careful not to mortgage the best years of your life for a bonus that will barely cover your therapy." },
        { date: "November 30, 2026", title: "The sound of weapons is not heard only at borders, but behind closed doors too 🕊️", body: "It feels as though we have grown used to living in a constant state of siege: nations against nations, governments against citizens, employees against employers, neighbors who no longer speak to one another, and hearts under the same roof that have forgotten how to listen.\n\nYet Scripture whispers a truth we often overlook: every storm outside is only the echo of the storm within. The war of the world begins wherever selfishness builds walls and pride puts out the light.\n\nPeace is not signed on paper and cannot be imposed by force; it blooms quietly from a heart at peace with itself. It is the choice to reach out a hand where others raise a fist, to answer harshness with gentleness, and to love without asking for anything in return.\n\nWe cannot stop all the wars on earth by ourselves, but we can extinguish the war inside our own soul. And sometimes, a single light kindled in the darkness is enough to show the way home. ✨\n\n“Blessed are the peacemakers, for they shall be called children of God.” (Matthew 5:9)" },
        { date: "November 29, 2026", title: "When people hurt you, don't punish your own soul", body: "With your first love, you walk in carrying your heart on a platter — no helmet, no bulletproof vest, and not a shred of self-preservation — and, of course, in that exact moment of pure candor you take a direct hit right to the heart. It is much the same with disappointments in church: it wasn't God who stomped into your soul with muddy boots, but people who forgot to leave their ego and imperfections at the coat rack. Yet neglecting your spiritual side just because church people hurt you is like going on a hunger strike because a waiter served you poorly: the waiter sleeps soundly, the Chef is completely blameless, and the only one left suffering with a hungry soul is still you." },
        { date: "November 28, 2026", title: "On the Peace of Not Having All the Answers", body: "We live in a world where everyone feels pressured to hold a final verdict on the universe before their first cup of coffee. At \"Not Your Church\", saying “I don't know yet” is completely allowed." },
        { date: "November 27, 2026", title: "Why Humor Is the Best Antidote to Dogmatism", body: "Wherever people can still laugh together kindly, rigidity melts away. We don't need identical beliefs to be good neighbors on the same planet." }
      ],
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
      q3: "Why is it called \"Not Your Church\"?",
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
      footOfferings: "Offerings",
      footFaq: "FAQ",
      footInvestors: "Partners & investors",
      footPrivacy: "Privacy",
      footDisclaimer: "\"Not Your Church\" offers spiritual and pastoral conversation. It is not a licensed counseling, psychotherapy or medical service and does not diagnose or treat any condition. If you are in crisis, call or text 988 (US) or 112 (EU). © {year} Constantin Daniel Ziegler."
    },

    ro: {
      pageTitle: "\"Not Your Church\" — Conversații oneste despre credință și îndoială",
      pageDesc: "Un spațiu fără judecată pentru oamenii care au depășit religia rigidă, dar nu și întrebările. Cercuri online restrânse și conversații unu-la-unu cu Constantin Daniel Ziegler, M.A. Teologie.",
      navHow: "Cum funcționează",
      navOfferings: "Opțiuni",
      navAbout: "Despre",
      navDaily: "Devoțional",
      navFaq: "Întrebări",
      navContact: "Scrie-mi",
      heroEyebrow: "Pentru căutători, sceptici și cei neafiliați religios",
      heroTitle: "Ai depășit instituția. <em>Nu și întrebările.</em>",
      heroLead: "\"Not Your Church\" este un spațiu calm, fără judecată, în care poți vorbi deschis despre credință, îndoială și sens — în cercuri online restrânse sau unu-la-unu, cu un teolog care ascultă oameni de peste două decenii.",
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
      offEyebrow: "Opțiuni",
      offTitle: "Prețuri simple și corecte.",
      offLead: "Comunitatea rămâne gratuită. Opțiunile plătite mențin proiectul sustenabil și răsplătesc timpul dedicat fiecărei conversații.",
      off1Tag: "Gratuit",
      off1Title: "Comunitate deschisă",
      off1List: [
        "Reflecții și videoclipuri scurte pe rețelele sociale",
        "Întrebări gratuite de pornire în Not Your Bible Chat",
        "Discuție introductivă gratuită de 20 de minute"
      ],
      off1Cta: "Alătură-te gratuit",
      off2Tag: "Cel mai ales",
      off2Title: "Cerc restrâns",
      off2Price: "$10 <small>/ lună</small>",
      off2List: [
        "Cerc săptămânal de 75 de minute pe Zoom (8–12 persoane)",
        "Chat privat al comunității între întâlniri",
        "Acces complet la Not Your Bible Chat",
        "Poți anula oricând"
      ],
      off2Cta: "Rezervă un loc",
      off3Tag: "Personal",
      off3Title: "Unu-la-unu",
      off3Price: "$50 <small>/ 50 min</small>",
      off3List: [
        "Conversație video privată cu Constantin",
        "Română, engleză sau germană",
        "Pachet de 4 sesiuni: $180"
      ],
      off3Cta: "Solicită o sesiune",
      offNote: "Not Your Bible Chat este un partener AI pentru explorarea întrebărilor despre Scriptură și credință. Nu este o persoană și nu înlocuiește ajutorul de specialitate. <a href=\"https://draghiciu75-svg.github.io/not-your-bible-chat/\" target=\"_blank\" rel=\"noopener\">Deschide aplicația ↗</a>",
      offPackCta: "Pachet 4 sesiuni ($180) ↗",
      offLegalNote: "Conversație spirituală și pastorală — nu este psihoterapie. Plățile se fac securizat prin Stripe sau PayPal. Vezi <a href=\"termeni.html\">Termeni, anulare și rambursare</a>.",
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
      aboutP2: "\"Not Your Church\" este răspunsul meu la asta: un loc care ia oamenii în serios cu zâmbetul pe buze. Nu trebuie să fii de acord cu mine, să crezi ce cred eu sau să rămâi mai mult decât îți este de folos.",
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
      shareHashtags: "#NotYourChurch #CredintaOnesta #DevotionalZilnic",
      defaultDailyPosts: [
        { date: "8 decembrie 2026", title: "Religia, start-up-ul paleolitic și afacerea eternă a propriului ego", body: "Circulă cu un succes de casă teoria potrivit căreia religia ar fi fost lansată undeva prin Paleolitic, ca un start-up cu un potențial extraordinar de creștere. Fondatorii: doi vânători de mamuți și un șef de trib cu aere de antreprenor vizionar, care probabil visa deja la o rundă de finanțare în blănuri. Ordinea de zi? Scurtă și la obiect: „Cum punem lesă speciei umane?”. S-a votat în unanimitate, procesul-verbal s-a dăltuit pe un bolovan și s-a trecut la implementare în dimineața următoare, imediat după micul dejun.\n\nO ipoteză absolut sclipitoare, demnă de un premiu pentru creativitate retrospectivă, cu un singur și minuscul defect de fabricație: nu există nicio dovadă că lucrurile s-ar fi petrecut astfel. Dar cine mai are nevoie de dovezi când are o teorie care sună atât de seducător?\n\nDa, religia este o forță colosală și, inevitabil, a atras mulți oportuniști. Indivizi cu o moralitate atât de elastică încât ar putea fi vândută la metru, care au descoperit destul de repede că spiritualitatea altora poate deveni o mină de aur. Au ambalat-o, au comercializat-o, au transformat-o în instrument de putere și, când împrejurările au fost favorabile, într-o adevărată industrie a fricii. Sufletul a primit tarif, mântuirea a căpătat ofertă promoțională, iar donația voluntară a devenit, în anumite locuri, aproape o condiție tehnică pentru accesul la paradis.\n\nDar să declari religia malefică din cauza celor care au profitat de ea este o performanță logică remarcabilă: cam la nivelul interzicerii electricității pentru că cineva a inventat scaunul electric. Atunci să scoatem în afara legii și cuțitele, fiindcă există criminali. Iar dacă tot facem curățenie generală, să desființăm și limbajul: fără el n-ar fi existat nici marile minciuni, nici propaganda și, mai ales, nici promisiunile electorale. O pierdere imensă pentru omenire, desigur, dar probabil suportabilă.\n\nÎn esența ei, religia nu este nici o conspirație diabolică, nici franciza unor administratori preistorici ai prostiei colective. Este expresia unei nevoi umane cât se poate de persistente: căutarea sensului, a transcendenței, a unui răspuns la întrebările care nu dispar doar pentru că am inventat internetul și am învățat să folosim un smartphone.\n\nOmul nu s-a trezit interesat de misterul existenței abia după ce primul șarlatan a descoperit potențialul comercial al divinității. Viața, moartea, suferința, nașterea, cerul înstelat și întrebarea despre ceea ce se află dincolo de propria existență nu au avut nevoie de o agenție de marketing pentru a deveni fascinante. E greu de imaginat omenirea stând liniștită în peșteră, complet indiferentă la toate aceste mistere, așteptând să apară un escroc inspirat care să-i explice că universul are și o componentă metafizică.\n\nDa! Vechimea nu garantează adevărul. Dar nici abuzul nu definește natura lucrului abuzat. Este vorba despre acea distincție elementară, dar teribil de incomodă, dintre unealtă și mâna care o folosește. Un detaliu care poate strica destul de repede un discurs construit exclusiv din indignare și câteva generalizări generoase.\n\nAplicând aceeași logică, ar trebui să declarăm știința malefică pentru că a contribuit la fabricarea armelor de distrugere în masă, arta vinovată pentru că a împodobit palate dictatoriale, medicina suspectă pentru că a fost folosită în experimente criminale, iar limbajul periculos pentru că a făcut posibile manipularea și propaganda. Și totuși, n-am văzut încă niciun marș de protest împotriva alfabetului. Pesemne că vocalele și consoanele au un lobby extraordinar de eficient.\n\nFaptul că religia a fost deturnată nu demonstrează că s-a născut ca o escrocherie. Demonstrează, mai degrabă, că omul are un talent aproape artistic de a transforma orice lucru valoros într-o oportunitate de profit sau de putere. Iar religia, tocmai pentru că atinge o coardă profundă a ființei umane, a devenit o țintă extrem de atractivă pentru cei care au înțeles că nu există afacere mai interesantă decât aceea în care clientul vine singur, își aduce propriile angoase și, la plecare, mai lasă și o donație.\n\nDar să nu uităm un amănunt: ca să falsifici o bancnotă, trebuie să existe mai întâi una autentică. Nimeni nu-și pierde nopțile tipărind bani de Monopoly. Iar dacă religia a putut fi exploatată atât de eficient, poate că merită să ne întrebăm și de ce răspunde unei nevoi atât de persistente, în loc să ne grăbim să expediem câteva milenii de experiență umană printr-o glumă despre niște șefi de trib și niște mamuți.\n\nIar acum vine partea cu adevărat delicioasă: comedia involuntară a celor care se află la extreme aparent ireconciliabile.\n\nPe de o parte, antreprenorii spirituali care au exploatat religia pentru bani, influență și putere. Pe de altă parte, cruciații moderni ai antireligiei, care o atacă uneori cu o fervoare aproape religioasă. Nu au ședințe comune, nu-și împart cotizațiile și, dacă s-ar întâlni pe trotuar, probabil s-ar privi cu disprețul rezervat dușmanilor de moarte.\n\nȘi totuși, au ceva în comun.\n\nUnii își ridică amvoane și cer supunere în numele credinței. Ceilalți își ridică tribune și cer aplauze în numele rațiunii. Unii pretind că dețin monopolul adevărului divin, ceilalți par convinși că au primit, printr-o procedură științifică încă nepublicată, monopolul inteligenței umane.\n\nUnii vor să conducă turma în numele lui Dumnezeu. Alții vor să-i explice că nici măcar n-ar trebui să creadă în Dumnezeu. Dar, dincolo de costume, recuzită și vocabular, există o tentație omenească pe care ambele tabere o cunosc foarte bine: aceea de a se considera centrul universului.\n\nPropriul ego devine, astfel, singura divinitate la care se închină ambele tabere. Diferența este doar de decor: unii îl împodobesc cu icoane, ceilalți cu diplome, citate din Nietzsche și câteva grafice științifice scoase strategic din context.\n\nSă nu generalizăm, totuși. Există oameni credincioși care gândesc liber și oameni necredincioși care au o modestie intelectuală admirabilă. Problema nu este credința sau absența ei, ci certitudinea arogantă că numai propria perspectivă merită să existe.\n\nȘi, sincer, dacă există un spectacol care merită urmărit, acesta este: omul, autoproclamată culme a inteligenței, transformând până și marea întrebare a existenței lui Dumnezeu într-un concurs de vanitate personală.\n\nUnii Îl neagă zgomotos pentru a-și lustrui aura de genii neînțelese. Alții Îl invocă teatral pentru a-și polei reputația de sfinți. Între timp, adevărul, dacă are nefericirea să se afle prin preajmă, așteaptă probabil la coadă, cu un număr de ordine în mână.\n\nIar undeva, Sus, dacă Dumnezeu chiar are simțul umorului pe care i-l atribuim, probabil că urmărește spectacolul cu un zâmbet larg și o pungă de popcorn.\n\nPentru că, după atâtea milenii de civilizație, am reușit o performanță remarcabilă: am inventat sateliți, inteligență artificială și telescoape capabile să privească la miliarde de ani-lumină, dar încă ne luptăm cu vecinul de idei ca să demonstrăm cine are dreptul exclusiv de a explica universul.\n\nSe pare că am evoluat spectaculos. Doar ego-ul a rămas în Paleolitic." },
        { date: "3 decembrie 2026", title: "Liniștea interioară nu se vinde", body: "Într-o lume care îți vinde epuizarea drept succes, liniștea interioară gratis a devenit cel mai periculos act de sabotaj împotriva capitalismului. Ai grijă să nu-ți amanetezi cei mai frumoși ani din viață pentru un bonus care abia îți va acoperi terapia." },
        { date: "30 noiembrie 2026", title: "Zgomotul armelor nu se aude doar la granițe, ci și în spatele ușilor închise 🕊️", body: "Pare că ne-am obișnuit să trăim într-o stare de asediu continuu: națiuni contra națiuni, guverne contra cetățeni, angajați contra angajatori, vecini care nu-și mai vorbesc și inimi care, sub același acoperiș, au uitat să se mai asculte.\n\nDar Scriptura ne șoptește un adevăr pe care adesea îl trecem cu vederea: toate furtunile de afară sunt doar ecoul furtunii din interior. Războiul lumii începe acolo unde egoismul ridică ziduri, iar mândria stinge lumina.\n\nPacea nu se semnează pe hârtie și nu se impune cu forța; ea înflorește tăcut, dintr-o inimă împăcată cu ea însăși. Este alegerea de a întinde o mână acolo unde alții ridică un pumn, de a răspunde cu blândețe la asprime și de a iubi fără a cere nimic în schimb.\n\nNu putem opri singuri toate războaiele pământului, dar putem stinge războiul din propriul suflet. Și, uneori, o singură lumină aprinsă în întuneric este de ajuns pentru a arăta drumul spre casă. ✨\n\n„Fericiți făcătorii de pace, că aceia fiii lui Dumnezeu se vor chema.“ (Matei 5:9)" },
        { date: "29 noiembrie 2026", title: "Când oamenii te rănesc, nu-ți pedepsi propriul suflet", body: "La prima iubire intri cu inima pe tavă, fără cască, fără vestă antiglonț și fără urmă de instinct de conservare — și, bineînțeles, fix în clipa aceea de candoare absolută încasezi o lovitură direct în inimă. Cam așa stau lucrurile și cu dezamăgirile din biserică: nu Dumnezeu ți-a intrat cu bocancii în suflet, ci oameni care au uitat să-și lase ego-ul și imperfecțiunile la cuier. Însă să-ți neglijezi latura spirituală doar pentru că te-au rănit oamenii bisericii e ca și cum ai intra în greva foamei fiindcă te-a servit prost un chelner: chelnerul doarme dus, Bucătarul n-are nicio vină, iar singurul care suferă și rămâne cu sufletul flămând ești tot tu." },
        { date: "28 noiembrie 2026", title: "Despre liniștea de a nu avea toate răspunsurile", body: "Trăim într-o lume în care toată lumea pare obligată să aibă o opinie definitivă despre univers înainte de prima cafea. La \"Not Your Church\" ai voie să spui „nu știu încă” și să te bucuri totuși de ziua de azi." },
        { date: "27 noiembrie 2026", title: "De ce umorul este cel mai bun antidot împotriva fanatismului", body: "Acolo unde oamenii mai pot râde împreună fără răutate, rigiditatea dispare. Nu trebuie să fim identici în convingeri ca să fim buni vecini pe aceeași planetă." }
      ],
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
      q3: "De ce se numește \"Not Your Church\"?",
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
      footOfferings: "Opțiuni",
      footFaq: "Întrebări",
      footInvestors: "Parteneri și investitori",
      footPrivacy: "Confidențialitate",
      footDisclaimer: "\"Not Your Church\" oferă conversații spirituale și pastorale. Nu reprezintă consiliere psihologică autorizată, psihoterapie sau servicii medicale și nu diagnostichează ori tratează afecțiuni. Dacă ești într-o situație de criză, sună la 112 (UE) sau 988 (SUA). © {year} Constantin Daniel Ziegler."
    },

    de: {
      pageTitle: "\"Not Your Church\" — Ehrliche Gespräche über Glaube und Zweifel",
      pageDesc: "Ein urteilsfreier Raum für Menschen, die aus starrer Religion herausgewachsen sind – nicht aber aus ihren Fragen. Kleine Online-Kreise und Einzelgespräche mit Constantin Daniel Ziegler, M.A. Theologie.",
      navHow: "So funktioniert's",
      navOfferings: "Angebote",
      navAbout: "Über mich",
      navDaily: "Impulse",
      navFaq: "FAQ",
      navContact: "Kontakt",
      heroEyebrow: "Für Suchende, Zweifelnde und konfessionsfreie Menschen",
      heroTitle: "Du bist aus der Institution herausgewachsen. <em>Nicht aus den Fragen.</em>",
      heroLead: "\"Not Your Church\" ist ein ruhiger, urteilsfreier Raum, um ehrlich über Glaube, Zweifel und Sinn zu sprechen — in kleinen Online-Kreisen oder im Einzelgespräch, mit einem Theologen, der Menschen seit zwei Jahrzehnten zuhört.",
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
      offEyebrow: "Angebote",
      offTitle: "Einfache, faire Preise.",
      offLead: "Die Community bleibt kostenlos. Bezahlte Angebote halten das Projekt tragfähig und honorieren die Zeit, die in jedes Gespräch fließt.",
      off1Tag: "Kostenlos",
      off1Title: "Offene Community",
      off1List: [
        "Impulse und kurze Videos auf Social Media",
        "Kostenlose Einstiegsfragen in Not Your Bible Chat",
        "Kostenloses 20-minütiges Kennenlerngespräch"
      ],
      off1Cta: "Kostenlos dabei sein",
      off2Tag: "Am beliebtesten",
      off2Title: "Kleiner Kreis",
      off2Price: "$10 <small>/ Monat</small>",
      off2List: [
        "Wöchentlicher 75-Minuten-Zoom-Kreis (8–12 Personen)",
        "Privater Community-Chat zwischen den Treffen",
        "Voller Zugang zu Not Your Bible Chat",
        "Jederzeit kündbar"
      ],
      off2Cta: "Platz reservieren",
      off3Tag: "Persönlich",
      off3Title: "Einzelgespräch",
      off3Price: "$50 <small>/ 50 Min.</small>",
      off3List: [
        "Vertrauliches Videogespräch mit Constantin",
        "Deutsch, Englisch oder Rumänisch",
        "Paket mit 4 Gesprächen: $180"
      ],
      off3Cta: "Gespräch anfragen",
      offNote: "Not Your Bible Chat ist ein KI-Begleiter, um Fragen zur Bibel und zum Glauben zu erkunden. Er ist kein Mensch und kein Ersatz für professionelle Hilfe. <a href=\"https://draghiciu75-svg.github.io/not-your-bible-chat/\" target=\"_blank\" rel=\"noopener\">App öffnen ↗</a>",
      offPackCta: "4er-Paket buchen ($180) ↗",
      offLegalNote: "Spirituelle &amp; seelsorgerliche Gespräche — keine Psychotherapie. Zahlungen laufen sicher über Stripe oder PayPal. Siehe <a href=\"termeni.html\">Nutzungsbedingungen, Stornierung &amp; Erstattung</a>.",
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
      aboutP2: "\"Not Your Church\" ist meine Antwort darauf: ein Ort, der Menschen ernst nimmt — mit einem Lächeln auf den Lippen. Du musst nicht meiner Meinung sein, nicht glauben, was ich glaube, und nicht länger bleiben, als es dir gut tut.",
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
      shareHashtags: "#NotYourChurch #EhrlicherGlaube #Tagesimpuls",
      defaultDailyPosts: [
        { date: "8. Dezember 2026", title: "Religion, das paläolithische Start-up und das ewige Geschäft mit dem eigenen Ego", body: "Mit großem Kassenerfolg kursiert die Theorie, Religion sei irgendwann im Paläolithikum als Start-up mit außergewöhnlichem Wachstumspotenzial gegründet worden. Die Gründer: zwei Mammutjäger und ein Stammesführer mit den Allüren eines visionären Unternehmers, der vermutlich schon von einer Finanzierungsrunde in Fellen träumte. Die Tagesordnung? Kurz und knapp: „Wie legen wir die menschliche Spezies an die Leine?“ Es wurde einstimmig abgestimmt, das Protokoll in einen Felsblock gemeißelt und die Umsetzung begann am nächsten Morgen, gleich nach dem Frühstück.\n\nEine absolut glänzende Hypothese, preisverdächtig in Sachen rückwirkender Kreativität, mit einem einzigen winzigen Konstruktionsfehler: Es gibt nicht den geringsten Beweis dafür, dass sich die Dinge jemals so zugetragen hätten. Aber wer braucht schon Beweise, wenn man eine Theorie hat, die so verführerisch klingt?\n\nJa, Religion ist eine gewaltige Kraft, und unvermeidlich hat sie viele Opportunisten angezogen. Individuen mit einer so elastischen Moral, dass man sie als Meterware verkaufen könnte, die ziemlich rasch entdeckten, dass die Spiritualität anderer eine Goldgrube sein kann. Sie haben sie verpackt, kommerzialisiert, in ein Machtinstrument verwandelt und, wo die Umstände günstig waren, in eine regelrechte Industrie der Angst. Die Seele bekam ein Preisschild, das Heil ein Sonderangebot, und die freiwillige Spende wurde mancherorts beinahe zu einer technischen Zugangsvoraussetzung für das Paradies.\n\nDoch die Religion wegen derer für böse zu erklären, die von ihr profitiert haben, ist eine bemerkenswerte logische Meisterleistung — ungefähr auf dem Niveau, Elektrizität zu verbieten, weil jemand den elektrischen Stuhl erfunden hat. Dann sollten wir auch Messer verbieten, weil es Verbrecher gibt. Und wenn wir schon beim Großreinemachen sind, schaffen wir am besten gleich auch die Sprache ab: Ohne sie hätte es weder große Lügen noch Propaganda und erst recht keine Wahlversprechen gegeben. Ein gewaltiger Verlust für die Menschheit natürlich, aber wahrscheinlich verkraftbar.\n\nIn ihrem Wesen ist Religion weder eine teuflische Verschwörung noch das Franchise prähistorischer Verwalter kollektiver Dummheit. Sie ist Ausdruck eines äußerst beharrlichen menschlichen Bedürfnisses: der Suche nach Sinn, nach Transzendenz, nach einer Antwort auf jene Fragen, die nicht einfach verschwinden, nur weil wir das Internet erfunden und gelernt haben, ein Smartphone zu bedienen.\n\nDer Mensch hat sich nicht erst dann für das Geheimnis der Existenz interessiert, als der erste Scharlatan das geschäftliche Potenzial des Göttlichen entdeckte. Leben, Tod, Leid, Geburt, der Sternenhimmel und die Frage, was jenseits des eigenen Daseins liegt, brauchten keine Marketingagentur, um faszinierend zu werden. Man kann sich kaum vorstellen, wie die Menschheit seelenruhig in der Höhle saß, völlig gleichgültig gegenüber all diesen Geheimnissen, und darauf wartete, dass ein einfallsreicher Betrüger vorbeikommt, um ihr zu erklären, dass das Universum auch eine metaphysische Komponente hat.\n\nJa! Alter garantiert keine Wahrheit. Aber Missbrauch definiert eben auch nicht das Wesen der missbrauchten Sache. Es geht um jene elementare, aber furchtbar unbequeme Unterscheidung zwischen dem Werkzeug und der Hand, die es führt — ein Detail, das eine ausschließlich aus Empörung und ein paar großzügigen Verallgemeinerungen gezimmerte Rede ziemlich schnell verderben kann.\n\nMit derselben Logik müssten wir die Wissenschaft für böse erklären, weil sie zur Herstellung von Massenvernichtungswaffen beigetragen hat, die Kunst für schuldig, weil sie Paläste von Diktatoren schmückte, die Medizin für verdächtig, weil sie für verbrecherische Experimente missbraucht wurde, und die Sprache für gefährlich, weil sie Manipulation und Propaganda erst möglich machte. Und dennoch habe ich noch keinen einzigen Protestmarsch gegen das Alphabet gesehen. Vermutlich verfügen Vokale und Konsonanten über eine außergewöhnlich wirksame Lobby.\n\nDass Religion zweckentfremdet wurde, beweist nicht, dass sie als Betrug entstanden ist. Es beweist vielmehr, dass der Mensch ein beinahe künstlerisches Talent besitzt, alles Wertvolle in eine Gelegenheit für Profit oder Macht zu verwandeln. Und gerade weil Religion eine tiefe Saite im menschlichen Wesen berührt, wurde sie zu einem äußerst attraktiven Ziel für jene, die verstanden haben, dass es kein interessanteres Geschäft gibt als eines, bei dem der Kunde von selbst hereinkommt, seine eigenen Ängste mitbringt und beim Hinausgehen auch noch eine Spende dalässt.\n\nVergessen wir jedoch ein Detail nicht: Um eine Banknote zu fälschen, muss es zunächst eine echte geben. Niemand schlägt sich die Nächte damit um die Ohren, Monopoly-Geld zu drucken. Und wenn Religion sich so wirksam ausbeuten ließ, lohnt es sich vielleicht, auch danach zu fragen, warum sie ein so hartnäckiges Bedürfnis anspricht, statt Jahrtausende menschlicher Erfahrung vorschnell mit einem Witz über ein paar Stammesführer und ein paar Mammuts abzutun.\n\nUnd nun kommt der wirklich köstliche Teil: die unfreiwillige Komödie derer, die an scheinbar unversöhnlichen Extremen stehen.\n\nAuf der einen Seite die spirituellen Unternehmer, die Religion für Geld, Einfluss und Macht ausgebeutet haben. Auf der anderen Seite die modernen Kreuzritter der Antireligion, die sie manchmal mit einem geradezu religiösen Eifer bekämpfen. Sie halten keine gemeinsamen Sitzungen ab, teilen sich keine Mitgliedsbeiträge, und würden sie sich auf dem Gehweg begegnen, würden sie einander wohl mit jener Verachtung mustern, die Erzfeinden vorbehalten ist.\n\nUnd doch haben sie etwas gemeinsam.\n\nDie einen errichten Kanzeln und fordern Gehorsam im Namen des Glaubens. Die anderen errichten Tribünen und fordern Applaus im Namen der Vernunft. Die einen beanspruchen das Monopol auf göttliche Wahrheit, die anderen scheinen überzeugt, durch ein noch unveröffentlichtes wissenschaftliches Verfahren das Monopol auf menschliche Intelligenz erhalten zu haben.\n\nDie einen wollen die Herde im Namen Gottes führen. Die anderen wollen ihr erklären, dass sie nicht einmal an Gott glauben sollte. Doch hinter Kostümen, Requisiten und Vokabular verbirgt sich eine allzu menschliche Versuchung, die beide Lager nur zu gut kennen: sich selbst für den Mittelpunkt des Universums zu halten.\n\nDas eigene Ego wird so zur einzigen Gottheit, vor der sich beide Lager verneigen. Der Unterschied liegt lediglich in der Dekoration: Die einen schmücken es mit Ikonen, die anderen mit Diplomen, Nietzsche-Zitaten und ein paar strategisch aus dem Zusammenhang gerissenen wissenschaftlichen Grafiken.\n\nVerallgemeinern wir jedoch nicht. Es gibt gläubige Menschen, die frei denken, und nichtgläubige Menschen von bewundernswerter intellektueller Bescheidenheit. Das Problem ist weder der Glaube noch dessen Abwesenheit, sondern die arrogante Gewissheit, dass allein die eigene Perspektive das Recht hat zu existieren.\n\nUnd ehrlich gesagt: Wenn es ein Schauspiel gibt, das sich lohnt anzusehen, dann dieses — der Mensch, selbsternannte Krone der Intelligenz, der selbst die große Frage nach der Existenz Gottes in einen persönlichen Eitelkeitswettbewerb verwandelt.\n\nDie einen leugnen Ihn lautstark, um ihre Aura unverstandener Genies aufzupolieren. Die anderen rufen Ihn theatralisch an, um ihren Ruf als Heilige zu vergolden. Währenddessen steht die Wahrheit, falls sie das Pech hat, in der Nähe zu sein, vermutlich mit einer Wartenummer in der Hand in der Schlange.\n\nUnd irgendwo dort Oben, falls Gott wirklich den Sinn für Humor hat, den wir Ihm zuschreiben, verfolgt Er das Schauspiel wohl mit einem breiten Lächeln und einer Tüte Popcorn.\n\nDenn nach so vielen Jahrtausenden Zivilisation haben wir eine bemerkenswerte Leistung vollbracht: Wir haben Satelliten, künstliche Intelligenz und Teleskope erfunden, die Milliarden Lichtjahre weit blicken können, aber wir streiten noch immer mit dem Gedankennachbarn darum, wer das exklusive Recht hat, das Universum zu erklären.\n\nEs scheint, wir haben uns spektakulär weiterentwickelt. Nur das Ego ist im Paläolithikum geblieben." },
        { date: "3. Dezember 2026", title: "Innere Ruhe ist nicht käuflich", body: "In einer Welt, die dir Erschöpfung als Erfolg verkauft, ist kostenlose innere Ruhe zum gefährlichsten Akt der Sabotage am Kapitalismus geworden. Pass auf, dass du nicht die schönsten Jahre deines Lebens für einen Bonus verpfändest, der gerade einmal deine Therapiekosten deckt." },
        { date: "30. November 2026", title: "Der Lärm der Waffen ist nicht nur an den Grenzen zu hören, sondern auch hinter verschlossenen Türen 🕊️", body: "Es scheint, als hätten wir uns daran gewöhnt, in einem ständigen Belagerungszustand zu leben: Nationen gegen Nationen, Regierungen gegen Bürger, Arbeitnehmer gegen Arbeitgeber, Nachbarn, die nicht mehr miteinander sprechen, und Herzen, die unter demselben Dach verlernt haben, einander zuzuhören.\n\nDoch die Schrift flüstert uns eine Wahrheit zu, die wir oft übersehen: Alle Stürme im Außen sind nur das Echo des Sturms im Inneren. Der Krieg der Welt beginnt dort, wo Egoismus Mauern errichtet und Stolz das Licht auslöscht.\n\nFrieden wird nicht auf Papier unterzeichnet und lässt sich nicht mit Gewalt erzwingen; er erblüht leise aus einem Herzen, das mit sich selbst im Reinen ist. Es ist die Entscheidung, dort eine Hand auszustrecken, wo andere eine Faust erheben, Härte mit Sanftmut zu beantworten und zu lieben, ohne eine Gegenleistung zu fordern.\n\nWir können nicht allein alle Kriege dieser Erde beenden, aber wir können den Krieg in unserer eigenen Seele löschen. Und manchmal genügt ein einziges Licht in der Dunkelheit, um den Weg nach Hause zu zeigen. ✨\n\n„Selig sind, die Frieden stiften; denn sie werden Gottes Kinder heißen.“ (Matthäus 5,9)" },
        { date: "29. November 2026", title: "Wenn Menschen dich verletzen, bestrafe nicht deine eigene Seele", body: "Bei der ersten Liebe geht man mit dem Herzen auf dem Silbertablett hinein – ohne Helm, ohne kugelsichere Weste und ohne jede Spur von Selbsterhaltungstrieb – und natürlich bekommt man genau in diesem Moment völliger Offenheit einen Schlag mitten ins Herz. Ganz ähnlich ist es mit Enttäuschungen in der Kirche: Nicht Gott ist dir mit schweren Stiefeln in die Seele getrampelt, sondern Menschen, die vergessen haben, ihr Ego und ihre Unvollkommenheiten an der Garderobe abzugeben. Doch deine spirituelle Seite zu vernachlässigen, nur weil Menschen in der Kirche dich verletzt haben, ist so, als würdest du in den Hungerstreik treten, weil dich ein Kellner schlecht bedient hat: Der Kellner schläft tief und fest, der Koch trägt keinerlei Schuld, und der Einzige, der leidet und mit einer hungrigen Seele zurückbleibt, bist immer noch du." },
        { date: "28. November 2026", title: "Über die Gelassenheit, nicht alle Antworten zu haben", body: "Wir leben in einer Welt, in der jeder vor dem ersten Kaffee ein endgültiges Urteil über das Universum abgeben soll. Bei \"Not Your Church\" darf man völlig entspannt sagen: „Ich weiß es noch nicht.“" },
        { date: "27. November 2026", title: "Warum Humor das beste Gegenmittel gegen Dogmatismus ist", body: "Wo Menschen noch freundlich miteinander lachen können, verschwindet Starrheit. Wir müssen nicht identisch denken, um gute Nachbarn auf demselben Planeten zu sein." }
      ],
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
      q3: "Warum heißt es \"Not Your Church\"?",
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
      footOfferings: "Angebote",
      footFaq: "FAQ",
      footInvestors: "Partner & Investoren",
      footPrivacy: "Datenschutz",
      footDisclaimer: "\"Not Your Church\" bietet spirituelle und seelsorgerliche Gespräche an. Es handelt sich nicht um zugelassene psychologische Beratung, Psychotherapie oder medizinische Behandlung und es werden keine Diagnosen oder Therapien gestellt. In einer Krise wende dich an die 112 (EU) oder 988 (USA). © {year} Constantin Daniel Ziegler."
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

    const inSubdir = /\/(about|how|offerings|daily|faq|contact)(\/|$)/.test(location.pathname || "");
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

  let sharedFilePosts = [];
  async function loadSharedPostsFile() {
    try {
      const res = await fetch(new URL("./posts.json?v=" + Date.now(), NYC_SCRIPT_BASE).href, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        sharedFilePosts = data;
        renderDailyPosts();
      }
    } catch (_) {}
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
      body: typeof p.body === "object" ? (p.body[currentLang] || p.body.en || p.body.ro || "") : (p.body || ""),
      author: t.postAuthor,
      ...(typeof customIndex === "number" ? { customIndex } : {})
    });

    const normalizedCustom = custom.map((p, idx) => normalizePost(p, idx));
    const normalizedShared = sharedFilePosts.map((p) => normalizePost(p));

    const allPosts = [...normalizedCustom, ...normalizedShared, ...t.defaultDailyPosts];
    allPosts.forEach((post, i) => {
      const art = document.createElement("article");
      art.className = "daily-card" + (i === 0 ? " featured-post" : "");
      const badge = i === 0 ? t.dailyBadgeToday : t.dailyBadgeArchive;
      art.innerHTML = `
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

  // Wire external Booking (Cal.com / Calendly), Payment (Stripe / PayPal), and Substack links from SITE_CONFIG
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
  bindExternalLink("ctaOffIntro", SITE_CONFIG.bookingIntroUrl);
  bindExternalLink("ctaOffCircle", SITE_CONFIG.paymentCircleUrl);
  bindExternalLink("ctaOffOneOnOne", SITE_CONFIG.paymentOneOnOneUrl || SITE_CONFIG.bookingOneOnOneUrl);
  bindExternalLink("ctaOffPack", SITE_CONFIG.paymentPackUrl);
  bindExternalLink("btnBlogExternal", SITE_CONFIG.substackUrl);

  if (CAL_BOOKING_URL) {
    const calWrap = document.getElementById("calBookingWrap");
    const calLink = document.getElementById("calBookingLink");
    if (calWrap && calLink) {
      calLink.href = CAL_BOOKING_URL;
      calWrap.style.display = "block";
    }
  }

  // Newsletter signup handler (MailerLite / Substack / Formspree / Web3Forms fallback)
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
        let res, data;
        if (endpoint) {
          res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              _subject: `"Not Your Church" — Newsletter signup (${currentLang.toUpperCase()})`,
              email,
              language: currentLang.toUpperCase(),
              source: "Newsletter box",
              page_url: location.href
            })
          });
          data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || "Newsletter signup failed");
        } else {
          res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject: `"Not Your Church" — New Newsletter Subscriber (${currentLang.toUpperCase()})`,
              from_name: "\"Not Your Church\" Newsletter",
              replyto: email,
              email,
              language: currentLang.toUpperCase(),
              source: "Newsletter signup",
              page_url: location.href
            })
          });
          data = await res.json().catch(() => ({}));
          if (!res.ok || !data.success) throw new Error(data.message || "Web3Forms newsletter failed");
        }
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
      } catch (err) {
        console.error("[Not Your Church newsletter]", err);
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
      const subject = `"Not Your Church" — New inquiry (${timezone} · ${currentLang.toUpperCase()})`;

      let res, data;
      if (FORMSPREE_ENDPOINT) {
        res = await fetch(FORMSPREE_ENDPOINT, {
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
        data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Formspree request failed");
      } else {
        res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: "\"Not Your Church\" Website",
            replyto: email,
            name,
            email,
            language: currentLang.toUpperCase(),
            timezone,
            interest: interestLabel,
            message,
            page_url: location.href
          })
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || "Web3Forms request failed");
      }

      form.reset();
      userPickedZone = false;
      $("connectZone").value = t.defaultZone;
      status.classList.add("success");
      status.textContent = t.formSuccess;
    } catch (err) {
      console.error("[Not Your Church contact form]", err);
      status.classList.add("error");
      status.textContent = t.formError;
    } finally {
      btn.disabled = false;
      btn.textContent = TRANSLATIONS[currentLang].btnSubmit;
    }
  });
