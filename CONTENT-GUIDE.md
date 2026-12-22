# Ghid de editare a conținutului

Tot ce vezi pe site poți adăuga sau modifica singur. Mai jos: unde se află fiecare lucru și ce ai de făcut.

| Ce vrei să schimbi | Unde | Trebuie rulat build-ul? |
|---|---|---|
| Adaugi / modifici un articol din **Daily** | `content/daily-posts.json` | **Nu** |
| Linkuri Cal.com, Formspree, Substack | `SITE_CONFIG` la începutul lui `site.js` | Nu |
| Textele paginilor (titluri, paragrafe, FAQ, butoane) | `site.js` (`TRANSLATIONS`, câte un bloc pentru `en`, `ro`, `de`) **și** același text în pagina HTML în engleză | **Da** |
| Termeni / Confidențialitate | `termeni.html`, `confidentialitate.html` (au propriile traduceri în fișier) | **Da** |
| Poze | `img/editorial/` (format `.webp`) | Nu |

## 1. Articole Daily (cel mai des folosit)

Deschide `content/daily-posts.json`. Poți face asta direct pe github.com: intri pe fișier → iconița creion ✏️ → modifici → **Commit changes**. Site-ul se actualizează în aproximativ un minut, fără alți pași.

Primul articol din listă apare ca **„Nota zilei”**, celelalte în **Arhivă**. Deci un articol nou se adaugă **la începutul** listei `posts`.

Șablon (copiază-l imediat după `"posts": [`):

```json
{
  "date":  { "en": "December 21, 2026", "ro": "21 decembrie 2026", "de": "21. Dezember 2026" },
  "title": { "en": "Titlu în engleză", "ro": "Titlu în română", "de": "Titel auf Deutsch" },
  "image": "morning",
  "body": {
    "en": ["Primul paragraf.", "Al doilea paragraf."],
    "ro": ["Primul paragraf.", "Al doilea paragraf."],
    "de": ["Erster Absatz.", "Zweiter Absatz."]
  }
},
```

**Poza articolului** (`"image"`, opțional): numele unei poze din `img/editorial/`, fără `.webp`. Alege-o după ce arată, nu după nume:

| Nume | Ce arată | Se potrivește la |
|---|---|---|
| `bible`, `study` | Biblie deschisă | Scriptură, studiu |
| `books`, `library` | rafturi cu cărți | învățare, întrebări, istorie |
| `coffee` | două cafele | conversație, prietenie |
| `friends` | trei oameni râzând la masă | grup mic, umor, online |
| `community`, `talk` | grup de oameni împreună | comunitate, biserică |
| `healing` | un copac singur pe apă | vindecare, durere, liniște |
| `rain` | picături de ploaie | tristețe, perioade grele |
| `stars` | cer înstelat | întrebări mari, Dumnezeu, speranță |
| `morning`, `sunrise` | răsărit, vale | început nou, speranță |
| `ocean` | plajă la apus | odihnă, pace |
| `mountain`, `forest` | munți, pădure | perspectivă, drum |
| `field` | drum prin deșert | călătorie, direcție |
| `journal` | peniță pe hârtie | scris, reflecție |
| `podcast` | microfon | podcast |

Dacă `image` lipsește sau numele nu există, articolul apare fără poză (iar verificarea automată te avertizează dacă numele e greșit).

Reguli:
- Fiecare element din lista `body` este **un paragraf**. Pentru un singur paragraf, un singur element.
- Între articole trebuie virgulă; după ultimul articol din listă **nu**.
- Ghilimelele din interiorul textului se scriu `\"` (de exemplu `\"Not Your Church\"`). Ghilimelele românești „ ” și germane „ “ se pot scrie direct.
- Engleza (`en`) este obligatorie, pentru că este limba de rezervă. Dacă lipsește `ro` sau `de`, se afișează varianta engleză. Verificarea îți dă un avertisment în acest caz.
- **Atenție:** dacă greșești sintaxa JSON (o virgulă lipsă, o ghilimea neînchisă), secțiunea Daily apare goală pe site până repari, deoarece publicarea nu așteaptă verificarea. GitHub Actions devine roșu și îți arată eroarea. După fiecare modificare, deschide pagina Daily și verifică. Dacă e goală, anulezi ultimul commit (Revert) sau repari fișierul.

Ca să **ștergi** un articol, scoți tot blocul dintre `{` și `}` (inclusiv virgula).

> Butonul „+ Postare nouă” din `?admin=1` salvează doar în browserul tău, nu pe site. Pentru publicare folosește fișierul JSON.

## 2. Textele paginilor

Textele sunt în `site.js`, în `TRANSLATIONS`, câte un bloc pentru `en`, `ro` și `de`. Fiecare text are o cheie (de exemplu `heroTitle`), iar pagina HTML îl referă prin `data-i18n="heroTitle"`.

Pași:
1. Schimbi textul în cele **trei limbi** din `site.js`.
2. Schimbi **același text** în varianta în engleză din pagina HTML (`index.html`, `about/index.html` etc.). Verificarea îți spune dacă ai uitat.
3. Rulezi `node scripts/build-i18n.mjs`. Asta regenerează paginile `/ro/` și `/de/` și `sitemap.xml`. **Nu edita manual** fișierele din `ro/` și `de/`.
4. Rulezi `node scripts/check-site.mjs` și faci commit.

Dacă adaugi un text nou, creezi o cheie nouă în toate cele 3 limbi și pui `data-i18n="cheiaNoua"` pe elementul din HTML.

## 3. Linkuri și servicii

În `SITE_CONFIG` (începutul lui `site.js`) sunt linkurile de programare Cal.com, endpoint-ul formularului (Formspree) și adresa Substack. Dacă schimbi serviciul care primește mesajele din formular, actualizează și **secțiunea 4 din Confidențialitate** în toate cele 3 limbi. Verificarea automată cere ca Formspree, Cal.com și Substack să fie menționate.

## 4. Verificare locală (opțional)

```bash
node scripts/build-i18n.mjs     # regenerează /ro/, /de/, sitemap
node scripts/check-site.mjs     # linkuri, SEO, JSON, consistență texte, confidențialitate
python3 -m http.server 8080     # apoi deschide http://localhost:8080
```

Previzualizează mereu prin `http://localhost`, nu prin dublu-click pe fișier. Browserul blochează încărcarea articolelor Daily dacă deschizi pagina direct din folder.

## 5. Ce se întâmplă la publicare

La fiecare push pe `main`, GitHub Actions rulează aceleași verificări, iar GitHub Pages publică site-ul. Dacă CI-ul este roșu, deschide detaliile rulării: mesajul spune ce fișier și ce cheie trebuie reparate.
