// Google Apps Script: SunnyHill lead sheet. Adapted from the old Team Flores script (git history), with the sensitive questions removed.
// Deploy as a Web App: Execute as Me, Anyone can access. Copy the /exec URL into the LEADS_SHEET_WEBHOOK_URL environment variable
// (Vercel, never in the code). After you change this script, deploy a new version.
// The website posts one form field named "data" that holds one JSON record (see api/lead.js, buildRecord). This script appends one row.
// It never receives a Social Security number, date of birth, income, credit or account number: the website does not ask for them.

var HEADERS = [
  'Timestamp', 'Name', 'Phone', 'Email', 'Goal', 'State', 'Timeline', 'Preferred contact time', 'Note', 'Source', 'Page', 'Page URL',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'Consent', 'Consent version', 'Consent text', 'Status', 'Notes'
];

function doPost(e) {
  try {
    var d = JSON.parse(e.parameter.data);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      d.timestamp || new Date().toISOString(), d.name || '', d.phone || '', d.email || '', d.goal || '', d.state || '', d.timeline || '',
      d.preferredContactTime || '', d.note || '', d.source || 'Website Sunnyhill', d.page || '', d.pageUrl || '',
      d.utm_source || '', d.utm_medium || '', d.utm_campaign || '', d.utm_term || '', d.utm_content || '',
      d.consent === true ? 'Yes' : 'No', d.consentVersion || '', d.consentText || '', 'New', ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ result: 'success' })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ status: 'ok', message: 'SunnyHill lead endpoint is live.' })).setMimeType(ContentService.MimeType.JSON);
}
