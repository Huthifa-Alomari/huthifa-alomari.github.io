// ===========================================================
// Contact form
// Checks every field, then sends the message to my inbox through
// Web3Forms (a static site has no server of its own to send email).
// ===========================================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  if (!form) return; // the script also loads fine on pages without the form

  const status = document.getElementById("form-status");
  const button = form.querySelector(".submit-btn");

  const fields = [
    { input: document.getElementById("fullname"), wrapper: document.getElementById("field-name") },
    { input: document.getElementById("email"), wrapper: document.getElementById("field-email") },
    { input: document.getElementById("country"), wrapper: document.getElementById("field-country") },
    { input: document.getElementById("comments"), wrapper: document.getElementById("field-comments") },
  ];

  function showStatus(text, kind) {
    status.textContent = text;
    status.className = "form-status " + kind;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault(); // send with JavaScript instead of reloading the page

    let allValid = true;
    fields.forEach(function (field) {
      const value = field.input.value.trim();
      let valid = value.length > 0;

      // extra check: make sure the email actually looks like an email
      if (field.input.id === "email" && valid) {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }

      field.wrapper.classList.toggle("invalid", !valid);
      if (!valid) allValid = false;
    });
    if (!allValid) return;

    const data = new FormData(form);
    data.set("name", fields[0].input.value.trim());
    data.set("email", fields[1].input.value.trim());
    data.set("message", fields[3].input.value.trim());
    data.set("replyto", fields[1].input.value.trim());

    button.disabled = true;
    showStatus("Sending…", "pending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();
      if (response.ok && result.success) {
        showStatus("Message sent ✓ Thank you, I'll reply soon.", "ok");
        form.reset();
      } else {
        showStatus("Sorry, the message could not be sent. Please email me instead.", "error");
      }
    } catch (err) {
      showStatus("No connection. Please check your internet and try again.", "error");
    } finally {
      button.disabled = false;
    }
  });
});
