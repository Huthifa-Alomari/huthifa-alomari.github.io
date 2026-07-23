// ===========================================================
// Contact form validation
// Checks every field is filled before "submitting", then shows
// a confirmation alert. No data actually leaves the browser —
// this is client-side only, which is what the assignment asks for.
// ===========================================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  if (!form) return; // script also loads fine on pages without the form

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from actually reloading/submitting

    const fields = [
      { input: document.getElementById("fullname"), wrapper: document.getElementById("field-name") },
      { input: document.getElementById("email"), wrapper: document.getElementById("field-email") },
      { input: document.getElementById("country"), wrapper: document.getElementById("field-country") },
      { input: document.getElementById("comments"), wrapper: document.getElementById("field-comments") },
    ];

    let allValid = true;

    fields.forEach(function (field) {
      const value = field.input.value.trim();
      let valid = value.length > 0;

      // extra check: make sure the email actually looks like an email
      if (field.input.id === "email" && valid) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        valid = emailPattern.test(value);
      }

      if (valid) {
        field.wrapper.classList.remove("invalid");
      } else {
        field.wrapper.classList.add("invalid");
        allValid = false;
      }
    });

    if (allValid) {
      alert("Thanks, " + fields[0].input.value.trim() + "! Your message was submitted successfully.");
      form.reset();
      fields.forEach(function (field) {
        field.wrapper.classList.remove("invalid");
      });
    }
  });
});
