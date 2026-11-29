// Sends the contact form and the newsletter signup to the Google Apps Script (apps-script/Code.gs),
// which adds a row to the matching Google Sheet. The confirmation shows on the same page, as on Framer.
//
// Mark a form with data-form="contact" or data-form="newsletter". Its field names must match the
// Sheet's column headings (Name, Email, Phone No, Company Name, Help Needed).
// Spam protection: a hidden "website" field that only bots fill in, and the time spent on the page.
import { CONTACT_EMAIL, FORM_ENDPOINT } from '../data/site';

const pageOpened = Date.now();

const MESSAGES = {
  contact: 'Thank you! Your message has been sent. We’ll get back to you soon.',
  newsletter: 'Thank you for subscribing!',
  error: `Something went wrong and your message wasn’t sent. Please try again, or write to ${CONTACT_EMAIL}.`,
  notConnected: 'Preview only: this form isn’t connected to the Google Sheet yet, so nothing was sent.',
};

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  const kind = form.dataset.form as 'contact' | 'newsletter';
  const status = document.querySelector<HTMLElement>(`[data-form-status="${kind}"]`);
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const label = button?.querySelector<HTMLElement>('[data-button-label]');

  const show = (text: string, isError = false) => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = isError ? 'error' : 'ok';
    status.hidden = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity(); // the browser points at the first field to fix
      return;
    }
    if (!FORM_ENDPOINT) {
      show(MESSAGES.notConnected);
      return;
    }

    const body = new URLSearchParams();
    for (const [name, value] of new FormData(form)) body.append(name, String(value));
    body.set('form', kind);
    body.set('elapsed', String(Date.now() - pageOpened));

    const original = label?.textContent;
    if (button) button.disabled = true;
    if (label) label.textContent = 'Sending…';
    try {
      // A plain form-encoded POST: Google answers it without any extra permission checks in the browser.
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body });
      const result = await response.json();
      if (!result.ok) throw new Error(result.status);
      form.reset();
      show(MESSAGES[kind]);
    } catch {
      show(MESSAGES.error, true);
    } finally {
      if (button) button.disabled = false;
      if (label && original) label.textContent = original;
    }
  });
}
