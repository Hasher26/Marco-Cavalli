# Marco Cavalli – Webseite

Webseite des Herrenausstatters **Marco Cavalli** (Malik Moden GmbH) in Dreieich-Sprendlingen.
Gebaut mit [Astro](https://astro.build) als statische Seite. Inhalte werden im eigenen Admin-Bereich unter **`/admin`** gepflegt ([Sveltia CMS](https://sveltiacms.app), kostenlos, Open Source).

## Was wo liegt

| Ordner / Datei | Inhalt |
|---|---|
| `content/produkte/` | Produkte (Foto, Name, Kategorie, Farbe, Herren/Kinder, Übergröße, Preis) |
| `content/kategorien/` | Hauptkategorien (Anzüge, Mäntel, …) inkl. Texten und Filtern |
| `content/unterkategorien/` | Unterkategorien je Kategorie (z. B. Smoking, Doppelreiher) – werden automatisch zu Filtern |
| `content/farben/` | Farben mit Farbcode für die Farbfilter |
| `content/einstellungen.yml` | Öffnungszeiten, verkaufsoffene Sonntage, Filialen, Anfahrt, Social Media, Impressum |
| `public/uploads/` | Hochgeladene Fotos |
| `public/admin/config.yml` | Was im Admin-Bereich bearbeitet werden kann |
| `server/admin-login.mjs` | Passwort-Login für den Admin-Bereich (gemeinsamer Code) |
| `functions/api/admin-login.js`, `netlify/functions/admin-login.mjs` | Anbindung des Logins an Cloudflare bzw. Netlify |
| `src/` | Code der Seiten (Startseite mit Animation, Kategorieseiten, Merkliste, Impressum …) |

## Live gehen (einmalig)

1. **Hosting bei Netlify (kostenlos):** Auf [netlify.com](https://www.netlify.com) mit GitHub anmelden → „Add new site“ → „Import an existing project“ → dieses Repo wählen. Build-Einstellungen kommen automatisch aus `netlify.toml`. Danach wird die Seite bei jeder Änderung automatisch neu gebaut.
2. **Domain:** z. B. `marco-cavalli.de` kaufen und in Netlify unter „Domain management“ verbinden und als *Primary domain* setzen. Sitemap, robots.txt und die Google-Adressen der Seiten passen sich beim nächsten Build automatisch an (Netlify liefert die Adresse als `URL`). Im Admin unter `public/admin/config.yml` ggf. `site_url` anpassen.
3. **Admin-Login einrichten (einmalig, ca. 10 Min.):**
   1. **GitHub-Schlüssel erstellen:** github.com → Profilbild → *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*. Name: `Marco Cavalli Admin`, Ablaufdatum möglichst lang, *Repository access: Only select repositories → Marco-Cavalli*, *Permissions → Contents: Read and write*. Erstellen und den Schlüssel kopieren.
   2. **In Netlify eintragen:** *Project configuration → Environment variables → Add a variable*:
      - `GITHUB_TOKEN` = der kopierte Schlüssel (der Name `GITHUB_KEY` funktioniert auch)
      - `ADMIN_PASSWORD` = euer Admin-Passwort (lang und nicht erratbar)
   3. *Deploys → Trigger deploy* klicken, damit die Werte aktiv werden.
   4. Fertig: Unten auf der Webseite auf **„Admin“** klicken (oder `/admin` öffnen) → **„Mit Passwort anmelden“**.
4. **Zugang für den Vater:** Er braucht nur das Passwort – kein Konto.
   - **Passwort ändern:** In Netlify `ADMIN_PASSWORD` ändern → *Trigger deploy*.
   - **Schlüssel abgelaufen?** Neuen GitHub-Schlüssel erstellen (wie oben) und `GITHUB_TOKEN` ersetzen → *Trigger deploy*.
5. **Vor dem Livegang:** Beispielprodukte (`content/produkte/beispiel-*.yml`) löschen bzw. durch echte ersetzen, Geschäftsanschrift + USt-ID im Admin unter „Öffnungszeiten & Kontakt → Impressum“ eintragen, Datenschutzerklärung ergänzen.

## Hosting bei Cloudflare Pages (empfohlen, kostenlos)

Netlify (kostenlos) erlaubt nur rund 20 Veröffentlichungen im Monat (300 Credits, 15 pro Veröffentlichung) – jede Speicherung im Admin ist eine. Cloudflare Pages erlaubt 500 Builds im Monat. Die Seite läuft auf beiden; der Login-Code ist für beide vorhanden.

1. Auf [dash.cloudflare.com](https://dash.cloudflare.com) ein kostenloses Konto anlegen.
2. *Workers & Pages → Erstellen → Pages → Mit Git verbinden* → GitHub verbinden → Repo **Marco-Cavalli** wählen.
3. Build-Einstellungen: Framework *Astro*, Build-Befehl `npm run build`, Ausgabeordner `dist`.
4. *Einstellungen → Variablen und Geheimnisse* (für **Production**), jeweils als *Secret*/verschlüsselt:
   - `ADMIN_PASSWORD` = Admin-Passwort
   - `GITHUB_TOKEN` = GitHub-Schlüssel (derselbe wie bei Netlify geht)
   - `SITE_URL` = Adresse der Seite, z. B. `https://marco-cavalli.pages.dev`, später die eigene Domain
5. Neu bereitstellen (*Deployments → Retry deployment*), dann `/admin` testen.
6. Wenn alles läuft: bei Netlify das Projekt löschen oder das automatische Bauen stoppen, damit nicht doppelt gebaut wird.

**Passwort ändern:** In Cloudflare `ADMIN_PASSWORD` ändern → neu bereitstellen.

## Eigene Domain

`.de`-Domains verkauft Cloudflare (Stand Dez. 2026) nicht selbst. Daher:

1. Domain bei einem deutschen Anbieter kaufen (z. B. INWX, IONOS, Strato, Hetzner, United Domains).
2. In Cloudflare *Domain hinzufügen* (kostenloser Plan) → Cloudflare nennt zwei Nameserver.
3. Beim Domain-Anbieter diese beiden Nameserver eintragen (kann bis zu 24 Std. dauern).
4. Im Pages-Projekt *Benutzerdefinierte Domains → Domain einrichten* → `marco-cavalli.de` und `www.marco-cavalli.de`.
5. `SITE_URL` auf die Domain ändern, in `public/admin/config.yml` `site_url`/`display_url` anpassen, neu bereitstellen.

## Im Admin-Bereich (für die Pflege)

- **Anmelden:** Unten auf der Webseite auf „Admin“ klicken → „Mit Passwort anmelden“.
- **Produkte:** „Produkte → Neu“: Name, Foto (direkt vom Handy), Kategorie, Unterkategorie, Farbe, Herren/Kinder, Übergröße, optional Preis. Speichern – nach ca. 1–2 Minuten ist es online.
- **Neue Unterkategorie** (z. B. bei Hemden „Smokinghemd“): „Unterkategorien → Neu“, Kategorie auswählen. Sobald ein Produkt sie nutzt, erscheint sie als Filter.
- **Neue Farbe:** „Farben → Neu“ mit Name und Farbcode (z. B. `#1F2A44`).
- **Öffnungszeiten / verkaufsoffene Sonntage:** „Öffnungszeiten & Kontakt“. Eingetragene Sonntage werden im „Jetzt geöffnet“-Status berücksichtigt.
- **Produkt ausblenden statt löschen:** Haken „Auf der Webseite anzeigen“ entfernen.

## Entwickeln

```bash
npm install
npm run dev      # lokale Vorschau auf http://localhost:4321
npm run build    # fertige Seite in dist/
npm run og       # Vorschaubild public/og.jpg + public/logo.png neu erzeugen (braucht Chrome oder Edge)
```

Schriften werden lokal ausgeliefert (`@fontsource`), nicht von Google-Servern (DSGVO). Das Admin-Programm (`@sveltia/cms`) wird beim Bauen aus `node_modules` nach `public/admin/` kopiert (`scripts/copy-cms.mjs`).
