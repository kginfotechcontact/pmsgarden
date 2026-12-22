# PMS GARDEN

Open `index.html` directly in a browser. Keep `style.css`, `script.js`, and `assets/` beside it. No installation or build step is required. Internet access is needed for Google Maps, WhatsApp and live submissions.

## Set up Google Sheets

1. Create a Google Spreadsheet named **PMS GARDEN – Customer Enquiries**.
2. Copy the spreadsheet ID from its URL, between `/d/` and `/edit`.
3. Open **Extensions → Apps Script**. Replace the editor contents with the complete contents of `google-apps-script.js`.
4. In **Project Settings → Script properties**, add `SPREADSHEET_ID` with the copied ID as its value. Keep this value in Apps Script, and out of the website files.
5. Save. Select `setup` in the function selector and click **Run**. Authorize access to the spreadsheet when prompted. This creates the `Enquiries` tab and its nine column headings.
6. Choose **Deploy → New deployment**, then **Web app**.
7. Set **Execute as** to **Me**. For an anonymously accessible public website, choose **Anyone** under **Who has access**, if your Google account and organization allow it. Visitors need no Google sign-in. This allows anyone with the URL to submit, so review incoming leads and limit access to the spreadsheet to the team that needs it. Google service quotas apply. If your organization disallows anonymous deployment, use an approved deployment arrangement before launch.
8. Click **Deploy**, complete authorization if prompted, and copy the Web App URL ending in `/exec`.
9. In `script.js`, set `PMS_CONFIG.endpoint` to that full `/exec` URL. Save and reopen `index.html`.
10. After changing Apps Script code, use **Deploy → Manage deployments → Edit**, select a new version and deploy it. Keep the `/exec` URL for the website.

## What gets recorded

The `Enquiries` tab contains submission time, customer name, mobile, preferred visit date, visitor count, plot size, message, enquiry type and lead status. Visit requests use `FREE SITE VISIT`, general enquiries use `GENERAL ENQUIRY`, and both start as `NEW`. Visit-only fields are blank for general enquiries.

The website sends a form-encoded POST using `no-cors`. The browser cannot read that response. A separate receipt callback checks the write recorded by Apps Script before showing success or resetting the form. Receipts contain status only and expire after 24 hours. A retry with unchanged details reuses the request ID during the current page session. If a write succeeds but its receipt cannot be recorded or retrieved, the page reports an unverified submission. Check the sheet before submitting again from another session.

## Test

1. Open `index.html`, select **Book Free Site Visit**, and try submitting an empty form or an invalid mobile number. The browser should prevent submission.
2. Submit a test visit with a future date. Wait for the verified confirmation and check that one row appears in `Enquiries` with `FREE SITE VISIT` and `NEW`.
3. Submit the contact form and check that a second row appears with `GENERAL ENQUIRY` and `NEW`.
4. Check the call, WhatsApp and directions links on a phone. Remove test rows from the sheet when finished.

## Troubleshooting

- **Online enquiries are not configured** means `PMS_CONFIG.endpoint` is still empty.
- **Submission could not be verified** can mean the network, deployment access, spreadsheet ID, authorization or Apps Script execution failed. Check **Executions** in Apps Script and inspect the sheet before retrying. A write can finish even when the browser misses its receipt.
- **Wrong or missing columns** means the existing `Enquiries` tab must have the exact headings in `HEADERS`, or be empty so `setup` can initialize it.
- **Changes do not appear** often means the deployment still uses an older version. Create a new deployment version and verify the website uses its `/exec` URL.
- **Google sign-in appears** means the deployment is not available to anonymous visitors. Review the deployment access setting with the account administrator.

## Content

Replace the files in `assets/` with approved site photographs, or update their paths in `index.html` and `style.css`. Current photographs are regional or illustrative, with credits in the footer. Edit offer labels in `PMS_CONFIG.offers` in `script.js`.

## Google documentation

- [Web app deployment](https://developers.google.com/apps-script/guides/web)
- [Content Service and redirects](https://developers.google.com/apps-script/guides/content)
- [Script properties](https://developers.google.com/apps-script/guides/properties)
