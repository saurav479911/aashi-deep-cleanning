# Google Apps Script Setup (Lead Integration)

This document explains how to set up the Google Apps Script integration for the public Contact Form so that leads are automatically saved to a Google Sheet.

## 1. Create the Google Sheet
1. Go to Google Sheets and create a new blank spreadsheet.
2. Name it something like `Aashi Deep Cleaning Leads`.
3. In the first row (A1 to H1), add the following column headers exactly:
   - `Timestamp`
   - `Lead ID`
   - `Name`
   - `Phone`
   - `Email`
   - `Service`
   - `Message`
   - `Source`
   - `Page`
   - `Status`
4. Freeze the top row so it stays visible.

## 2. Add the Google Apps Script
1. In your Google Sheet, go to `Extensions` > `Apps Script`.
2. Delete any existing code in `Code.gs` and paste the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    const leadId = "ADL-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    
    // Append row matching the headers
    sheet.appendRow([
      new Date().toISOString(),
      leadId,
      data.name || "N/A",
      data.phone || "N/A",
      data.email || "N/A",
      data.service || "N/A",
      data.message || "",
      data.source || "website",
      data.page || "/",
      "NEW"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      leadId: leadId
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 3. Deploy as Web App
1. Click the blue `Deploy` button in the top right corner.
2. Select `New deployment`.
3. Click the gear icon next to "Select type" and choose `Web app`.
4. Fill in the deployment details:
   - Description: `Lead Capture Endpoint`
   - Execute as: `Me (your email)`
   - Who has access: `Anyone` (This is required so the website can send data to it).
5. Click `Deploy`. 
6. (Google may ask you to authorize access to your Google Account. Follow the prompts to allow it).
7. Copy the **Web app URL**. It will look like `https://script.google.com/macros/s/.../exec`.

## 4. Add to Next.js Environment
1. Open the `.env.local` file in the root of your Next.js project.
2. Paste the URL you just copied:
```env
NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_UNIQUE_ID/exec
```
3. Restart your Next.js development server.

## 5. Test
1. Go to your local website's Contact Form.
2. Submit a test lead.
3. Verify that the UI says "Enquiry Received" and shows a Lead ID.
4. Check your Google Sheet to confirm the row was added!
