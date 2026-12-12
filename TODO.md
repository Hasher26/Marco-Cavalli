# Offene Punkte

Was noch zu tun ist, damit die Seite komplett ist. Erledigtes abhaken (`[x]`).

## Rechtliches

- [ ] **USt-ID eintragen:** Admin → „Öffnungszeiten & Kontakt“ → Impressum → USt-ID. Solange dort `[folgt]` steht, wird der Abschnitt im Impressum ausgeblendet und der Build warnt.
- [ ] **Hosting in der Datenschutzerklärung prüfen:** Der Text erkennt den Hoster beim Bauen automatisch (Netlify bzw. Cloudflare Pages). Nach dem Umzug zu Cloudflare `/datenschutz/` aufrufen und prüfen, ob dort „Cloudflare Pages“ steht.
- [ ] **Datenschutzerklärung prüfen lassen** (Fachperson/Anwalt). Besonders prüfen:
  - Auftragsverarbeitungsvertrag (Art. 28 DSGVO) mit dem Hoster tatsächlich abgeschlossen bzw. in dessen AGB enthalten?
  - Ist der Hoster nach dem EU-US Data Privacy Framework zertifiziert?
  - Anschrift der Aufsichtsbehörde Hessen noch aktuell?
- [ ] **Impressum prüfen lassen** (Geschäftsführer, Registernummer, Anschrift).

## Inhalte

- [ ] Echte Fotos für Hemden, Accessoires und Schuhe – danach die Beispiel-Produkte (`content/produkte/beispiel-*.yml`) löschen bzw. ersetzen.
- [ ] Preise und Übergrößen bei den Produkten im Admin pflegen.

## Hosting & Domain

- [ ] Domain `marco-cavalli.de` bei INWX registrieren (Inhaber Malik Moden GmbH).
- [ ] Cloudflare-Konto anlegen, Pages mit dem Repo verbinden, `ADMIN_PASSWORD`, `GITHUB_TOKEN`, `SITE_URL` setzen.
- [ ] Nameserver bei INWX auf Cloudflare umstellen, Domain im Pages-Projekt verbinden, `SITE_URL` und `site_url`/`display_url` in `public/admin/config.yml` anpassen.
- [ ] E-Mail-Weiterleitung `info@marco-cavalli.de` → Hotmail.
- [ ] Netlify abschalten.
- [ ] Google-Unternehmensprofil anlegen.
