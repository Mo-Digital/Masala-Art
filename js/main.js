/**
 * Masala Art – gemeinsame Interaktionen für alle Seiten:
 * mobiles Menü, Jahr im Footer, Formular-Handling.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  setCopyrightYear();
  initReservationForm();
});

function initMobileNav() {
  const toggle = document.querySelector(".hamburger");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setCopyrightYear() {
  const el = document.querySelector("[data-current-year]");
  if (el) el.textContent = new Date().getFullYear();
}

/**
 * Reservierungsformular:
 * Die Seite ist rein statisch (kein eigenes Backend). Das Formular sendet
 * standardmäßig per POST an Formspree (https://formspree.io).
 *
 * EINRICHTUNG DURCH DEN BETREIBER:
 * 1. Kostenloses Konto auf https://formspree.io anlegen und ein Formular erstellen.
 * 2. Die eigene Formular-ID in reservierung.html im <form>-Tag eintragen:
 *      action="https://formspree.io/f/DEINE_FORM_ID"
 * 3. Fertig – Anfragen landen dann direkt im Formspree-Postfach / per E-Mail-Weiterleitung.
 *
 * Solange keine eigene Formspree-ID eingetragen ist, nutzt das Formular
 * automatisch den mailto-Fallback (öffnet das E-Mail-Programm des Gastes).
 */
function initReservationForm() {
  const form = document.querySelector("#reservation-form");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const placeholderAction = form.dataset.placeholderAction;

  form.addEventListener("submit", async (event) => {
    const usesPlaceholder = !form.action || form.action.includes(placeholderAction);

    if (usesPlaceholder) {
      event.preventDefault();
      sendViaMailto(form);
      return;
    }

    event.preventDefault();
    setStatus(status, "Anfrage wird gesendet …", null);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        setStatus(status, "Vielen Dank! Ihre Reservierungsanfrage wurde gesendet. Wir melden uns schnellstmöglich bei Ihnen.", "success");
        form.reset();
      } else {
        throw new Error("Formspree-Fehler");
      }
    } catch (error) {
      setStatus(status, "Die Anfrage konnte nicht automatisch gesendet werden. Bitte rufen Sie uns an oder nutzen Sie den E-Mail-Button.", "error");
      sendViaMailto(form, false);
    }
  });
}

function sendViaMailto(form, autoOpen = true) {
  const status = form.querySelector(".form-status");
  const data = new FormData(form);
  const subject = encodeURIComponent(`Tischreservierung – ${data.get("name") || "Gast"}`);
  const bodyLines = [
    `Name: ${data.get("name") || ""}`,
    `Telefon: ${data.get("phone") || ""}`,
    `E-Mail: ${data.get("email") || ""}`,
    `Datum: ${data.get("date") || ""}`,
    `Uhrzeit: ${data.get("time") || ""}`,
    `Personenzahl: ${data.get("guests") || ""}`,
    "",
    "Nachricht:",
    `${data.get("message") || ""}`
  ];
  const body = encodeURIComponent(bodyLines.join("\n"));
  const mailtoLink = `mailto:info@masala-art.de?subject=${subject}&body=${body}`;

  if (autoOpen) {
    window.location.href = mailtoLink;
    if (status) {
      setStatus(status, "Ihr E-Mail-Programm wird geöffnet, um die Reservierungsanfrage an info@masala-art.de zu senden.", "success");
    }
  } else {
    const fallbackLink = form.querySelector(".mailto-fallback");
    if (fallbackLink) fallbackLink.href = mailtoLink;
  }
}

function setStatus(el, message, state) {
  if (!el) return;
  el.textContent = message;
  if (state) {
    el.setAttribute("data-state", state);
  } else {
    el.removeAttribute("data-state");
  }
}
