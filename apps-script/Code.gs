/**
 * AI Village website: form handler (Google Apps Script)
 *
 * Receives the contact form and the newsletter signup from aivillagecommunity.com and adds one row
 * to the matching Google Sheet, exactly as Framer did:
 *   contact    -> "Contact Us Form | Framer"         columns: Date, Name, Email, Phone No, Company Name, Help Needed
 *   newsletter -> "Newsletter Subscribers | Framer"  columns: Date, Email
 *
 * Rows are filled by column heading, so the Sheets keep working even if columns are moved.
 * If a row can't be saved, the message is emailed to the team instead, so nothing is lost.
 *
 * Set up once, while signed in as formak@formakestudio.com (the owner of both Sheets):
 *   1. script.google.com > New project, paste this file, save.
 *   2. Run "checkSetup" once and allow the permissions Google asks for.
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 *   4. Copy the Web app URL into src/data/site.ts (FORM_ENDPOINT).
 * The live copy is the one in Google; this file in the repository is kept for reference.
 */

const SHEETS = {
  contact: {
    id: '1z34Buk7zcmWlE9CWNBq7NfoeJDT0qh-djG7arRzaYEs',
    fields: ['Name', 'Email', 'Phone No', 'Company Name', 'Help Needed'],
  },
  newsletter: {
    id: '1VNH7-U-ouhLKwwy1suY8Ve2XsFz2qnla4ob8UXl5yZA',
    fields: ['Email'],
  },
};

const TEAM_EMAIL = 'hello@aivillagecommunity.com';
const MAX_LENGTH = { 'Help Needed': 5000 }; // every other field: 200 characters
const MIN_SECONDS_ON_PAGE = 3; // people take longer than this to fill in a form; bots don't

function doPost(e) {
  const p = (e && e.parameter) || {};
  const form = SHEETS[p.form];
  if (!form) return reply(false, 'unknown-form');

  // Spam checks (at least Framer's "Basic" level). Bots get a normal-looking answer and nothing is stored.
  if (p.website) return reply(true, 'ok'); // hidden field that only bots fill in
  if (Number(p.elapsed) < MIN_SECONDS_ON_PAGE * 1000) return reply(true, 'ok');

  // Every field is required, as on the live site; check lengths and the email format.
  const values = {};
  for (const field of form.fields) {
    const value = String(p[field] || '').trim();
    if (!value) return reply(false, 'missing');
    if (value.length > (MAX_LENGTH[field] || 200)) return reply(false, 'too-long');
    // A leading = + - @ would make Sheets treat the text as a formula; the apostrophe keeps it as text.
    values[field] = /^[=+\-@]/.test(value) ? "'" + value : value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.Email)) return reply(false, 'bad-email');

  const date = Utilities.formatDate(new Date(), 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'"); // same format as Framer's rows
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(form.id).getSheets()[0];
    const headings = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    sheet.appendRow(headings.map((h) => (h === 'Date' ? date : values[h] !== undefined ? values[h] : '')));
    return reply(true, 'ok');
  } catch (error) {
    try {
      const lines = Object.keys(values).map((k) => k + ': ' + values[k]);
      MailApp.sendEmail(
        TEAM_EMAIL,
        'AI Village website: a ' + p.form + ' message could not be saved to its Sheet',
        'This arrived from the website at ' + date + ' but could not be added to the Sheet, so here it is:\n\n' +
          lines.join('\n') + '\n\nReason: ' + error,
      );
      return reply(true, 'emailed');
    } catch (mailError) {
      return reply(false, 'not-saved');
    }
  } finally {
    lock.releaseLock();
  }
}

// Opening the Web app URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return reply(true, 'AI Village form handler is running');
}

// Run once from the editor: it asks Google for permission and checks both Sheets can be opened.
function checkSetup() {
  for (const name of Object.keys(SHEETS)) {
    const sheet = SpreadsheetApp.openById(SHEETS[name].id).getSheets()[0];
    const headings = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const missing = SHEETS[name].fields.filter((f) => headings.indexOf(f) === -1);
    Logger.log(name + ': ' + (missing.length ? 'missing columns ' + missing.join(', ') : 'OK, columns ' + headings.join(', ')));
  }
  Logger.log('Email quota left today: ' + MailApp.getRemainingDailyQuota());
}

function reply(ok, status) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, status: status })).setMimeType(ContentService.MimeType.JSON);
}
