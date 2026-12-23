const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
const SHEET_NAME = 'Wishes';

function doPost(e) {
  const name = String((e.parameter && e.parameter.name) || '').trim().slice(0, 80);
  const wish = String((e.parameter && e.parameter.wish) || '').trim().slice(0, 1000);
  if (!name || !wish) return HtmlService.createHtmlOutput('Please enter your name and wishes.');
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) { sheet = ss.insertSheet(SHEET_NAME); sheet.appendRow(['Timestamp','Name','Wish']); }
  sheet.appendRow([new Date(), name, wish]);
  return HtmlService.createHtmlOutput('Thank you! Your wish has been received.');
}
