# Masala Art – Website

Statische Website für das indische Restaurant **Masala Art** in Heilbronn
(Inhaber: Vikram Singh). Reines HTML/CSS/JavaScript – kein Server, keine
Datenbank, kein Build-Schritt nötig. Kann direkt über GitHub Pages gehostet
werden.

## Projektstruktur

```
├── index.html            Startseite
├── speisekarte.html       Vollständige Speisekarte (Tabs)
├── getraenkekarte.html    Getränkekarte (Tabs)
├── mittagsmenue.html      Wochenplan Mittagstisch
├── reservierung.html      Reservierungsformular
├── erlebnisse.html        Besondere Angebote / Events
├── kochkurs.html          Indischer Kochkurs, VHS-Kooperationen
├── catering.html          Catering für Events, Hochzeiten, Feiern
├── kontakt.html           Adresse, Karte, Kontaktformular
├── impressum.html         Impressum nach § 5 TMG
├── datenschutz.html       Datenschutzerklärung (Vorlage)
├── css/style.css          Gesamtes Styling (Farben, Typografie, Layout)
├── js/menu-data.js        Zentrale Datenquelle: Speisekarte, Getränke, Mittagsmenü, Erlebnisse
├── js/render-menu.js      Rendert die Karten aus menu-data.js
├── js/main.js             Mobiles Menü, Formular-Handling, Footer-Jahr
├── images/favicon.svg     Favicon
├── robots.txt, sitemap.xml
└── .github/workflows/pages.yml   Optionaler Deploy-Workflow für GitHub Pages
```

## Lokal starten

Da die Seite komplett statisch ist, reicht ein einfacher lokaler Webserver
(nötig, da `fetch`/Formulare in manchen Browsern bei `file://` Einschränkungen
haben):

```bash
# Python (meist vorinstalliert)
python3 -m http.server 8000

# oder Node.js
npx serve .
```

Anschließend im Browser `http://localhost:8000` öffnen.

## Inhalte anpassen

### Speisekarte, Getränkekarte, Mittagsmenü, Erlebnisse
Alle Preise und Texte liegen zentral in **`js/menu-data.js`**. Dort einfach
Namen, Beschreibungen, Preise oder Tags (`vegan`, `vegetarian`, `gf`, `fish`,
`meat`) anpassen – die passenden Seiten aktualisieren sich automatisch, ohne
dass HTML verändert werden muss.

### Öffnungszeiten, Adresse, Kontaktdaten
Diese Angaben stehen direkt im HTML (Header/Footer/Kontaktseite) sowie im
JSON-LD-Schema in `index.html`. Da es sich um wiederkehrende Blöcke handelt,
beim Ändern bitte auf allen Seiten konsistent anpassen (Suchen & Ersetzen im
Editor eurer Wahl empfiehlt sich, z. B. nach der Telefonnummer suchen).

### Bilder
Aktuell werden Platzhalter (`.img-placeholder`) mit Icon und Beschriftung
verwendet – gekennzeichnet mit `<!-- TODO: echtes Foto einsetzen -->`. Um ein
echtes Foto einzusetzen, den `.img-placeholder`-Block durch z. B.
`<img src="images/dein-foto.jpg" alt="Beschreibung" class="...">` ersetzen.
Bilder am besten im Ordner `images/` ablegen.

### Reservierungs- und Kontaktformular
Die Seite hat kein eigenes Backend. Formulare senden standardmäßig per POST an
[Formspree](https://formspree.io):

1. Kostenloses Konto auf formspree.io anlegen, neues Formular erstellen.
2. Die eigene Formular-ID im jeweiligen `<form action="...">` eintragen
   (`reservierung.html` und `kontakt.html`).
3. Fertig – Anfragen landen im Formspree-Postfach bzw. werden per E-Mail
   weitergeleitet.

Solange keine eigene Formspree-ID hinterlegt ist, öffnet das
Reservierungsformular automatisch das E-Mail-Programm des Gastes (Versand an
`info@masala-art.de`).

### Social-Media-Links
Die Platzhalter-Links zu Facebook, Instagram und TikTok stehen in `js/menu-data.js`
(`RESTAURANT_INFO.social`) sowie direkt in den Footer-/Header-Blöcken jeder
Seite – dort jeweils die echten Profil-URLs eintragen.

## Deployment auf GitHub Pages

**Option A – Einstellung im Repository (empfohlen, ohne Workflow-Datei):**
1. Repository auf GitHub pushen.
2. Unter *Settings → Pages* als Quelle den Branch `main` und Verzeichnis `/ (root)`
   auswählen.
3. Die Seite ist danach unter `https://<username>.github.io/<repo>/` erreichbar.

**Option B – GitHub Actions Workflow (bereits enthalten):**
Die Datei `.github/workflows/pages.yml` deployt die Seite automatisch bei jedem
Push auf `main`. Dafür unter *Settings → Pages* als Quelle **"GitHub Actions"**
auswählen. Der Workflow benötigt keine weitere Konfiguration.

## SEO & Technik

- Deutsche Meta-Titel/-Beschreibungen und Open-Graph-Tags auf jeder Seite
- Schema.org-Daten (`Restaurant`) in `index.html`
- Google-Maps-Embed auf `kontakt.html`
- `robots.txt` und `sitemap.xml` im Root – Domain darin bei Bedarf anpassen
- Keine Tracking-Cookies; daher aktuell kein Cookie-Banner eingebunden (siehe
  Hinweis in `datenschutz.html`)

## Rechtliche Hinweise

Impressum (`impressum.html`) und Datenschutzerklärung (`datenschutz.html`)
wurden nach bestem Wissen auf Basis der bereitgestellten Angaben bzw.
gängiger Standardvorlagen erstellt. Bitte vor Veröffentlichung durch eine
rechtskundige Person prüfen lassen.
