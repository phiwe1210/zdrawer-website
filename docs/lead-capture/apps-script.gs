/**
 * Zdrawer lead capture: Google Apps Script web app.
 * Receives leads from the website's /api/lead route and appends one row per lead to the Sheet this
 * script is attached to: tab "Merchants" (shop sign-ups) or tab "Customers" (people signing up).
 *
 * Setup: see README.md in this folder. Set the secret in Project Settings > Script properties as
 * WEBHOOK_SECRET (the same value as SHEETS_WEBHOOK_SECRET in the website's .env.local). Never paste the
 * secret into this file.
 */

var TABS = {
  merchant: {
    name: "Merchants",
    headers: ["Submitted (UTC)", "Shop name", "Owner name", "Industry", "Industry (other)", "Area / suburb", "Phone", "Email", "Consent", "Page", "Status", "Notes"],
    row: function (d) {
      return [d.submittedAt, d.shopName, d.ownerName, d.industry, d.industryOther, d.area, d.phone, d.email, d.consent ? "Yes" : "No", d.page, "New", ""];
    },
  },
  customer: {
    name: "Customers",
    headers: ["Submitted (UTC)", "First name", "Surname", "Phone", "Email", "Consent", "Page", "Status", "Notes"],
    row: function (d) {
      // Consent is a notice on this form (no tick box), so the value is "notice shown".
      return [d.submittedAt, d.firstName, d.surname, d.phone, d.email, d.consent || "", d.page, "New", ""];
    },
  },
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var expected = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!expected || data.secret !== expected) return reply({ ok: false, error: "unauthorised" });

    var tab = TABS[data.type];
    if (!tab) return reply({ ok: false, error: "unknown type" });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getOrCreateTab(tab);
      // Text cells keep leading zeros on phone numbers (0821234567, not 821234567).
      var values = tab.row(data).map(function (v) { return v === undefined || v === null ? "" : String(v); });
      sheet.appendRow(values.map(function (v) { return /^0\d+$/.test(v) ? "'" + v : v; }));
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Opening the web-app URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return reply({ ok: true, service: "zdrawer-leads" });
}

function getOrCreateTab(tab) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(tab.name);
  if (!sheet) {
    sheet = ss.insertSheet(tab.name);
    sheet.appendRow(tab.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, tab.headers.length).setFontWeight("bold");
  }
  return sheet;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
