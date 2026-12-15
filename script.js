// Add your Google Forms responder URL below.
const GOOGLE_FORM_URL = "PASTE_YOUR_GOOGLE_FORM_RESPONDER_URL_HERE";

const feedbackLink = document.getElementById("feedback-link");
if (feedbackLink) {
  if (GOOGLE_FORM_URL.startsWith("https://")) {
    feedbackLink.href = GOOGLE_FORM_URL;
  } else {
    feedbackLink.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your Google Forms responder URL in script.js before publishing.");
    });
  }
}

const copyButton = document.getElementById("copy-account");
const accountNumber = document.getElementById("account-number");
const copyStatus = document.getElementById("copy-status");

if (copyButton && accountNumber) {
  copyButton.addEventListener("click", async () => {
    const value = accountNumber.textContent.trim();
    try {
      await navigator.clipboard.writeText(value);
      copyStatus.textContent = "Account number copied.";
    } catch {
      copyStatus.textContent = "Copy unavailable. Please select the number manually.";
    }
  });
}
