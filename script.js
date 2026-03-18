const form = document.getElementById("registrationForm");
const password = document.getElementById("password");
const strengthFill = document.getElementById("strengthFill");

// Checklist elements
const lengthReq = document.getElementById("lengthReq");
const upperReq = document.getElementById("upperReq");
const numberReq = document.getElementById("numberReq");
const specialReq = document.getElementById("specialReq");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  let isValid = true;

  const firstName = document.getElementById("firstName");
  const middleName = document.getElementById("middleName");
  const lastName = document.getElementById("lastName");
  const course = document.getElementById("course");
  const gender = document.getElementsByName("gender");
  const terms = document.getElementById("terms");

  const nameRegex = /^[A-Za-z]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  if (!nameRegex.test(firstName.value)) {
    showError(firstName, "Only letters allowed");
    isValid = false;
  }

  if (middleName.value && !nameRegex.test(middleName.value)) {
    showError(middleName, "Only letters allowed");
    isValid = false;
  }

  if (!nameRegex.test(lastName.value)) {
    showError(lastName, "Only letters allowed");
    isValid = false;
  }

  if (course.value === "") {
    showError(course, "Please select a course");
    isValid = false;
  }

  if (!passwordRegex.test(password.value)) {
    showError(password, "Password does not meet requirements");
    isValid = false;
  }

  let genderSelected = false;
  gender.forEach(g => { if (g.checked) genderSelected = true; });
  if (!genderSelected) {
    showError(gender[0], "Select gender");
    isValid = false;
  }

  if (!terms.checked) {
    showError(terms, "You must accept terms");
    isValid = false;
  }

  if (isValid) {
    if (confirm("Are you sure you want to submit?\nClick OK to continue or Cancel to go back.")) {
      alert("Registration Successful!");
      form.reset();
      strengthFill.style.width = "0%";
      resetChecklist();
    }
  }
});

function showError(input, message) {
  const formGroup = input.closest(".form-group");
  formGroup.querySelector(".error").textContent = message;
}

// Auto-format names
document.querySelectorAll("#firstName, #middleName, #lastName").forEach(input => {
  input.addEventListener("blur", () => {
    if (input.value) {
      input.value = input.value.charAt(0).toUpperCase() + input.value.slice(1).toLowerCase();
    }
  });
});

// Password strength bar + checklist
password.addEventListener("input", () => {
  let strength = 0;

  // Length
  if (password.value.length >= 8) {
    strength++;
    lengthReq.textContent = "✅ At least 8 characters";
  } else {
    lengthReq.textContent = "❌ At least 8 characters";
  }

  // Uppercase
  if (/[A-Z]/.test(password.value)) {
    strength++;
    upperReq.textContent = "✅ At least 1 uppercase letter";
  } else {
    upperReq.textContent = "❌ At least 1 uppercase letter";
  }

  // Number
  if (/\d/.test(password.value)) {
    strength++;
    numberReq.textContent = "✅ At least 1 number";
  } else {
    numberReq.textContent = "❌ At least 1 number";
  }

  // Special character
  if (/[@$!%*?&]/.test(password.value)) {
    strength++;
    specialReq.textContent = "✅ At least 1 special character (@$!%*?&)";
  } else {
    specialReq.textContent = "❌ At least 1 special character (@$!%*?&)";
  }

  const percentage = (strength / 4) * 100;
  strengthFill.style.width = percentage + "%";
});

// Reset checklist after successful submit
function resetChecklist() {
  lengthReq.textContent = "❌ At least 8 characters";
  upperReq.textContent = "❌ At least 1 uppercase letter";
  numberReq.textContent = "❌ At least 1 number";
  specialReq.textContent = "❌ At least 1 special character (@$!%*?&)";
}