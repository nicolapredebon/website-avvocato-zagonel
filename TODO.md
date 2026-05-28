# TODO — Sito Avvocato Zagonel

Sito live: https://charming-gumdrop-bfe74a.netlify.app  
Repo: https://github.com/nicolapredebon/website-avvocato-zagonel

---

## 1. Form di contatto (Formspree)

- [ ] Creare account su https://formspree.io con l'email dell'avvocato
- [ ] Creare un nuovo form su Formspree → copiare l'ID (es. `xqkrbpzw`)
- [ ] In `index.html` sostituire `YOUR_FORMSPREE_ID` con l'ID ottenuto (riga ~870)
- [ ] `git add index.html && git commit -m "feat: add Formspree form ID" && git push`
- [ ] Testare invio del form sul sito live e verificare ricezione email

---

## 2. Dominio personalizzato

- [ ] Verificare se l'avvocato ha già un dominio registrato (es. `avvocatozagonel.it`)
  - **Se sì**: accedere al pannello del registrar (Aruba, GoDaddy, ecc.) e aggiungere un CNAME record che punta a `charming-gumdrop-bfe74a.netlify.app`
  - **Se no**: registrare il dominio (consigliato direttamente da Netlify → *Domain settings → Add domain* oppure su Aruba)
- [ ] Su Netlify → *Site configuration → Domain management → Add custom domain*
- [ ] Abilitare HTTPS gratuito (Let's Encrypt) — Netlify lo fa automaticamente dopo la verifica del dominio

---

## 3. Contenuto da completare

- [ ] **P.IVA avvocato** — inserire il numero P.IVA nel footer (cerca `[da inserire]` in `index.html`)
- [ ] **Indirizzo preciso dello studio** — attualmente è solo "Vicenza, Italia"; aggiungere via e numero civico se disponibile
- [ ] **Foto professionali** — aggiungere foto dell'avvocato nella sezione "Chi Sono" e immagini contestuali (già predisposta la struttura HTML)

---

## 4. URL Netlify (opzionale, in attesa del dominio)

- [ ] Netlify → *Site configuration → Site name* → rinominare in qualcosa di leggibile (es. `avvocato-zagonel`)
  → il sito diventa `avvocato-zagonel.netlify.app`

---

## 5. SEO & Analytics (opzionale ma consigliato)

- [ ] Aggiungere Google Analytics o Plausible per tracciare le visite
- [ ] Creare `sitemap.xml` e `robots.txt`
- [ ] Registrare il sito su Google Search Console dopo aver collegato il dominio
- [ ] Verificare i meta tag Open Graph per la condivisione sui social
