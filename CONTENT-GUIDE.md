# Cum adaugi și modifici conținut

Totul se face pe github.com, din browser. Textele site-ului sunt în engleză.

## Articol nou
1. Deschide [folderul de articole](https://github.com/draghiciu75-svg/not-your-church/tree/main/content/articles).
2. **Add file → Create new file**.
3. Numele fișierului devine adresa paginii: doar litere mici, fără diacritice, cu cratime. Exemplu: `grief-without-answers.md`
4. Copiază modelul de mai jos, completează-l și apasă **Commit changes** (direct în `main`).

```
---
title: Grieving without easy answers
summary: One or two sentences shown under the title and on Google.
category: Loss and hope
date: 2027-01-15
question: What would you like to say to the person you lost?
draft: yes
---

## A first subtitle

Write your paragraph here. Leave an empty line between paragraphs.

- a list item
- another one

> A sentence you want to highlight.

You can use **bold**, *italic* and [a link](./conversations.html).
```

**Cât timp scrie `draft: yes`, articolul nu apare pe site.** Când e gata, șterge linia.
Atenție: depozitul este public, deci și ciornele pot fi citite de oricine pe GitHub.

Ca articolul să apară și pe prima pagină, adaugă în blocul de sus:

```
card: I do not know how to say goodbye.
order: 5
```

## Modific un articol
Deschide fișierul, apasă creionul, schimbă textul, apoi **Commit changes**.

## Șterg un articol
Deschide fișierul, **··· → Delete file**, apoi **Commit changes**.

## Cât durează
Câteva minute. Poți urmări în fila **Actions**: bifă verde înseamnă publicat.
Cu X roșu, deschide rularea și citește mesajul. De obicei lipsește un câmp sau data este scrisă greșit.

**Nu edita** fișierele `.html` ale articolelor: se rescriu automat.

## Alte pagini (About, FAQ etc.)
Deschide fișierul `.html` (de exemplu `about.html`), apasă creionul și schimbă **doar textul dintre etichete**, nu ce este între `<` și `>`.
