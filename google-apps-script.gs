/** CRAFTSS_EG — Google Sheets order intake. Deploy as a Web App. */
const SHEET_NAME = 'Orders';
const HEADERS = ['Order ID','Created At','Customer Name','Phone','Governorate','Full Address','Items','Order Notes','Payment Method','InstaPay Number','Deposit Required','Deposit Status','Order Status','Final Total (EGP)','Deposit Amount (EGP)','Remaining Amount (EGP)','Transfer Proof Selected','Source'];
function setup() {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName(SHEET_NAME);
  if(!sh) sh=ss.insertSheet(SHEET_NAME);
  if(sh.getLastRow()===0) sh.appendRow(HEADERS);
  sh.setFrozenRows(1);
  sh.getRange(1,1,1,HEADERS.length).setFontWeight('bold').setBackground('#17130e').setFontColor('#d9b875');
  sh.autoResizeColumns(1,HEADERS.length);
  return 'CRAFTSS_EG Orders sheet is ready.';
}
function doPost(e) {
  const lock=LockService.getScriptLock();
  try {
    const raw=e&&e.parameter&&e.parameter.payload;
    if(!raw) throw new Error('Missing order payload');
    const o=JSON.parse(raw);
    ['orderId','customerName','phone','governorate','address'].forEach(k=>{if(!o[k]) throw new Error('Missing '+k);});
    if(!Array.isArray(o.items)||!o.items.length) throw new Error('No order items');
    if(String(o.customerName).length>120||String(o.phone).length>30||String(o.address).length>500) throw new Error('Invalid field length');
    lock.waitLock(10000);
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    let sh=ss.getSheetByName(SHEET_NAME);
    if(!sh){setup();sh=ss.getSheetByName(SHEET_NAME);}
    const last=sh.getLastRow();
    if(last>1){const ids=sh.getRange(2,1,last-1,1).getDisplayValues().flat();if(ids.includes(String(o.orderId)))return ContentService.createTextOutput(JSON.stringify({ok:true,duplicate:true})).setMimeType(ContentService.MimeType.JSON);}
    sh.appendRow([String(o.orderId),String(o.createdAt||new Date().toISOString()),String(o.customerName),String(o.phone),String(o.governorate),String(o.address),o.items.map(String).join(' | '),String(o.notes||''),'InstaPay','01007573479','50%','Pending Deposit','Pending Deposit','','','',''+(o.proofSelected?'Yes (attach in WhatsApp)':'No'),'CRAFTSS_EG Website']);
    return ContentService.createTextOutput(JSON.stringify({ok:true,orderId:o.orderId})).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err.message||err)})).setMimeType(ContentService.MimeType.JSON);
  } finally {try{lock.releaseLock();}catch(_){} }
}
