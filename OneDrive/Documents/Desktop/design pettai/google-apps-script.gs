/**
 * Design Pettai — Google Sheets Enquiry Receiver (Google Apps Script)
 *
 * SETUP (takes ~2 minutes):
 * 1. Create a new Google Sheet (e.g. "Design Pettai Enquiries").
 * 2. Click Extensions → Apps Script.
 * 3. Delete any existing code in Code.gs and paste this entire file.
 * 4. Click Deploy → New deployment.
 *    - Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize the script when prompted and copy the Web app URL
 *    (looks like https://script.google.com/macros/s/.../exec).
 * 6. Paste that URL into `data.js` under `brand.googleSheetWebAppUrl`.
 */

const SHEET_NAME = 'Enquiries';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Reference ID',
      'Submitted At',
      'Full Name',
      'Email',
      'Company',
      'Service Required',
      'Timeline',
      'Project Details',
    ]);
    sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      payload.refId || '',
      payload.submittedAt || new Date().toISOString(),
      payload.name || '',
      payload.email || '',
      payload.company || '',
      payload.service || '',
      payload.timeline || '',
      payload.details || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, refId: payload.refId || '' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: 'Design Pettai Google Sheets endpoint is live.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
