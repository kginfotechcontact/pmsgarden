// Paste this file into the spreadsheet's Apps Script editor.
// Set SPREADSHEET_ID in Project Settings > Script properties.
const SHEET_TAB = 'Enquiries';
const HEADERS = [
  'Submission Date & Time', 'Customer Name', 'Mobile Number',
  'Preferred Site Visit Date', 'Number of Visitors', 'Interested Plot Size',
  'Message', 'Enquiry Type', 'Lead Status'
];
const RECEIPT_PREFIX = 'receipt:';
const RECEIPT_LIFETIME = 24 * 60 * 60 * 1000;
const TIME_ZONE = 'Asia/Kolkata';

function jsonResult_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function spreadsheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Spreadsheet is not configured.');
  return SpreadsheetApp.openById(id);
}

function sheet_() {
  const book = spreadsheet_();
  let sheet = book.getSheetByName(SHEET_TAB);
  if (!sheet) sheet = book.insertSheet(SHEET_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  } else {
    const existing = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
    if (existing.some(function (value, i) { return value !== HEADERS[i]; })) {
      throw new Error('The Enquiries tab has unexpected column headings.');
    }
  }
  return sheet;
}

// Run once from the editor to authorize access and prepare the sheet.
function setup() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { sheet_(); SpreadsheetApp.flush(); }
  finally { lock.releaseLock(); }
}

function validId_(value) { return typeof value === 'string' && /^[a-f0-9]{32}$/.test(value); }
function text_(value, max) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string' || value.length > max) throw new Error('Invalid field.');
  return value.trim();
}
function safeCell_(value) {
  // Keep customer text as text when written to a spreadsheet cell.
  return /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
}
function validate_(input) {
  if (!input || typeof input !== 'object') throw new Error('Invalid enquiry.');
  const type = text_(input.type, 20);
  const name = text_(input.name, 100);
  const phone = text_(input.phone, 20).replace(/[\s()-]/g, '').replace(/^\+91/, '');
  const plotSize = text_(input.plotSize, 30);
  const message = text_(input.message, 2000);
  if (['visit', 'contact'].indexOf(type) < 0 || !name || !/^[6-9]\d{9}$/.test(phone)) {
    throw new Error('Invalid enquiry.');
  }
  if (['', '3 cents', '4 cents', '5 cents', 'Not decided'].indexOf(plotSize) < 0) {
    throw new Error('Invalid plot size.');
  }
  let date = '';
  let visitors = '';
  if (type === 'visit') {
    date = text_(input.date, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Invalid date.');
    const parsed = Utilities.parseDate(date, TIME_ZONE, 'yyyy-MM-dd');
    const today = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd');
    if (Utilities.formatDate(parsed, TIME_ZONE, 'yyyy-MM-dd') !== date || date < today) {
      throw new Error('Invalid date.');
    }
    visitors = Number(input.visitors);
    if (!Number.isInteger(visitors) || visitors < 1 || visitors > 50) throw new Error('Invalid visitor count.');
  }
  return [new Date(), safeCell_(name), phone, date, visitors, plotSize,
    safeCell_(message), type === 'visit' ? 'FREE SITE VISIT' : 'GENERAL ENQUIRY', 'NEW'];
}

function receipt_(id) {
  const raw = PropertiesService.getScriptProperties().getProperty(RECEIPT_PREFIX + id);
  if (!raw) return null;
  const value = JSON.parse(raw);
  return Date.now() - value.at < RECEIPT_LIFETIME ? value.status : null;
}
function recordReceipt_(id, status) {
  const props = PropertiesService.getScriptProperties();
  const all = props.getProperties();
  const now = Date.now();
  Object.keys(all).forEach(function (key) {
    if (key.indexOf(RECEIPT_PREFIX) === 0 && now - JSON.parse(all[key]).at >= RECEIPT_LIFETIME) {
      props.deleteProperty(key);
    }
  });
  props.setProperty(RECEIPT_PREFIX + id, JSON.stringify({ status: status, at: now }));
}

function doPost(e) {
  const id = e && e.parameter && e.parameter.requestId;
  if (!validId_(id)) return jsonResult_({ success: false });
  const lock = LockService.getScriptLock();
  let acquired = false;
  try {
    lock.waitLock(20000);
    acquired = true;
    const previous = receipt_(id);
    if (previous) return jsonResult_({ success: previous === 'saved', status: previous });
    let row;
    try { row = validate_(JSON.parse(e.parameter.payload)); }
    catch (error) {
      recordReceipt_(id, 'rejected');
      return jsonResult_({ success: false, status: 'rejected' });
    }
    const sheet = sheet_();
    const next = sheet.getLastRow() + 1;
    sheet.getRange(next, 3, 1, 2).setNumberFormat('@');
    sheet.getRange(next, 1, 1, HEADERS.length).setValues([row]);
    SpreadsheetApp.flush();
    recordReceipt_(id, 'saved');
    return jsonResult_({ success: true, status: 'saved' });
  } catch (error) {
    console.error(String(error));
    return jsonResult_({ success: false, status: 'unknown' });
  } finally {
    if (acquired) lock.releaseLock();
  }
}

// The browser can read this small receipt through a script element even when
// the POST response is opaque. It never returns customer details.
function doGet(e) {
  const id = e && e.parameter && e.parameter.receipt;
  const callback = e && e.parameter && e.parameter.callback;
  if (!validId_(id) || callback !== 'pmsReceipt' + id) return jsonResult_({ success: false });
  const status = receipt_(id) || 'pending';
  return ContentService.createTextOutput(callback + '(' + JSON.stringify({ status: status }) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
