// Anthony Nweke portfolio. Deploy as a web app running as the owner.
// Only a valid single-use portfolio receipt can cause an email to the owner.
function doPost(event) {
  const output = sent => ContentService.createTextOutput(JSON.stringify({sent: sent}))
    .setMimeType(ContentService.MimeType.JSON);
  try {
    const text = event.postData.contents;
    if (text.length > 256) return output(false);
    const input = JSON.parse(text);
    if (!/^[a-f0-9-]{36}$/.test(input.id) || !/^[\w-]{43}$/.test(input.token)) return output(false);
    const owner = Session.getEffectiveUser().getEmail();
    const site = "https://anthony-omega.vercel.app";
    const result = UrlFetchApp.fetch(site + "/api/alerts/claim", {
      method: "post", contentType: "application/json", muteHttpExceptions: true, followRedirects: false,
      payload: JSON.stringify({id: input.id, token: input.token, owner: owner})
    });
    if (result.getResponseCode() !== 200) return output(false);
    const claim = JSON.parse(result.getContentText());
    if (claim.ok !== true || claim.receipt !== input.id.slice(0, 8)) return output(false);
    MailApp.sendEmail({
      to: owner,
      name: "Anthony Nweke Portfolio",
      subject: "New portfolio inquiry - " + claim.receipt,
      body: "Someone sent you a message through your portfolio on " + claim.received +
        ".\n\nRead it and reply in your private dashboard.\n" + site + "/admin"
    });
    return output(true);
  } catch (error) {
    return output(false);
  }
}
