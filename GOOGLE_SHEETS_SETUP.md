# CRAFTSS_EG — Google Sheets Order Management

## Included
- A unique Order ID is generated at checkout and included in the WhatsApp message.
- Once connected, the order is sent to the Google Sheet and starts as `Pending Deposit`.
- The sheet tracks customer/contact/address, items, InstaPay, 50% deposit status, order status, and editable amount fields.

## One-time connection
1. Create a Google Sheet named `CRAFTSS_EG Orders`.
2. Open **Extensions → Apps Script**.
3. Replace the script editor content with `google-apps-script.gs` from this package and save.
4. Select `setup` and click **Run** once. Approve the requested Google permissions. This creates the `Orders` tab and column headers.
5. Choose **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then deploy.
6. Copy the Web App URL ending in `/exec`.
7. In `index.html`, replace `PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `GOOGLE_SHEETS_WEB_APP_URL` with the URL.
8. Upload/redeploy the updated website.

## Important limitations
- Google Drive/Sheets is not connected to this workspace, so the integration code is prepared but is NOT live until you complete the one-time setup above.
- The website sends a background no-cors POST. The browser cannot read the response; verify the first test order directly in the `Orders` tab.
- A proof file selected at checkout is not uploaded to Google Drive. The sheet only notes whether one was selected; the customer still attaches the screenshot manually in WhatsApp.
- The Web App endpoint is public. Add CAPTCHA/rate limiting or a server-side intake service before high-volume launch. Do not store card details or sensitive payment credentials.
- New rows default to `Pending Deposit`. Update Deposit Status and Order Status only after manually checking the transfer.

## Suggested workflow
`Pending Deposit` → `Deposit Received` → `In Production` → `Ready to Ship` → `Shipped` → `Delivered`
