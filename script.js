document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");

  var fields = [
    { input: document.getElementById("name"), error: document.getElementById("name-error"), message: "Please enter your name." },
    { input: document.getElementById("email"), error: document.getElementById("email-error"), message: "Please enter a valid email address." },
    { input: document.getElementById("message"), error: document.getElementById("message-error"), message: "Please enter a message." }
  ];

  function validateField(field) {
    var input = field.input;
    var valid = input.checkValidity();
    if (!valid) {
      field.error.textContent = field.message;
      input.setAttribute("aria-invalid", "true");
    } else {
      field.error.textContent = "";
      input.removeAttribute("aria-invalid");
    }
    return valid;
  }

  fields.forEach(function (field) {
    field.input.addEventListener("blur", function () {
      validateField(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var allValid = true;
    var firstInvalid = null;

    fields.forEach(function (field) {
      var valid = validateField(field);
      if (!valid) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field.input;
      }
    });

    if (!allValid) {
      status.textContent = "There are errors in the form. Please review the fields highlighted below.";
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.textContent = "Thanks, " + fields[0].input.value.split(" ")[0] + "! Your message has been received.";
    form.reset();
  });
});
