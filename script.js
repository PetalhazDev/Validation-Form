const storageKey = "entryDeskUsers";

const tabRegister = document.getElementById("tabRegister");
const tabLogin = document.getElementById("tabLogin");
const registerWrap = document.getElementById("registerWrap");
const loginWrap = document.getElementById("loginWrap");

const registerForm = document.getElementById("registerForm");
const registerSuccess = document.getElementById("registerSuccess");
const registerSuccessText = document.getElementById("registerSuccessText");
const goToLogin = document.getElementById("goToLogin");

const fullName = document.getElementById("fullName");
const fullNameError = document.getElementById("fullNameError");
const registerEmail = document.getElementById("registerEmail");
const registerEmailError = document.getElementById("registerEmailError");
const registerPassword = document.getElementById("registerPassword");
const registerPasswordError = document.getElementById("registerPasswordError");
const confirmPassword = document.getElementById("confirmPassword");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const termsCheck = document.getElementById("termsCheck");
const termsError = document.getElementById("termsError");

const loginForm = document.getElementById("loginForm");
const loginSuccess = document.getElementById("loginSuccess");
const loginSuccessText = document.getElementById("loginSuccessText");
const resetLogin = document.getElementById("resetLogin");

const loginEmail = document.getElementById("loginEmail");
const loginEmailError = document.getElementById("loginEmailError");
const loginPassword = document.getElementById("loginPassword");
const loginPasswordError = document.getElementById("loginPasswordError");

const ruleIds = ["ruleLength", "ruleUpper", "ruleLower", "ruleNumber", "ruleSymbol"];

let lastRegisteredEmail = "";

function showTab(name) {
const isRegister = name === "register";
registerWrap.hidden = !isRegister;
loginWrap.hidden = isRegister;
tabRegister.classList.toggle("isActive", isRegister);
tabLogin.classList.toggle("isActive", !isRegister);
}

function wireToggle(button, input) {
button.addEventListener("click", function () {
const isHidden = input.type === "password";
input.type = isHidden ? "text" : "password";
button.textContent = isHidden ? "Hide" : "Show";
});
}

function checkRules(value) {
return {
ruleLength: value.length >= 8,
ruleUpper: value !== value.toLowerCase(),
ruleLower: value !== value.toUpperCase(),
ruleNumber: /\d/.test(value),
ruleSymbol: /[^\w\s]|_/.test(value)
};
}

function updateRuleList(value) {
const results = checkRules(value);
ruleIds.forEach(function (id) {
document.getElementById(id).classList.toggle("isMet", results[id]);
});
}

function validateName(value) {
const text = value.trim();
if (text === "") {
return "Enter your full name.";
}
if (text.length < 2) {
return "Your name must have at least 2 characters.";
}
return "";
}

function validateEmail(value) {
const text = value.trim();
if (text === "") {
return "Enter your email address.";
}
const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!pattern.test(text) || text.includes("..")) {
return "Enter a valid email address such as name@example.com.";
}
return "";
}

function validateRegisterPassword(value) {
if (value === "") {
return "Create a password.";
}
const results = checkRules(value);
if (!results.ruleLength) {
return "Use at least 8 characters.";
}
if (value.length > 64) {
return "Use 64 characters or fewer.";
}
if (!results.ruleUpper) {
return "Add an uppercase letter.";
}
if (!results.ruleLower) {
return "Add a lowercase letter.";
}
if (!results.ruleNumber) {
return "Add a number.";
}
if (!results.ruleSymbol) {
return "Add a symbol such as ! or @.";
}
return "";
}

function validateConfirm(value) {
if (value === "") {
return "Confirm your password.";
}
if (value !== registerPassword.value) {
return "The passwords do not match.";
}
return "";
}

function validateTerms() {
if (!termsCheck.checked) {
return "You must accept the terms to continue.";
}
return "";
}

function validateLoginPassword(value) {
if (value === "") {
return "Enter your password.";
}
return "";
}

function applyResult(input, errorElement, message) {
errorElement.textContent = message;
input.classList.toggle("isInvalid", message !== "");
input.classList.toggle("isValid", message === "");
return message === "";
}

function clearField(input, errorElement) {
errorElement.textContent = "";
input.classList.remove("isInvalid");
input.classList.remove("isValid");
}

function watchField(input, errorElement, validator) {
input.addEventListener("blur", function () {
applyResult(input, errorElement, validator());
});
input.addEventListener("input", function () {
const touched = input.classList.contains("isInvalid") || input.classList.contains("isValid");
if (touched) {
applyResult(input, errorElement, validator());
}
});
}

function loadUsers() {
try {
const saved = localStorage.getItem(storageKey);
return saved ? JSON.parse(saved) : [];
} catch (error) {
return [];
}
}

function saveUsers(users) {
localStorage.setItem(storageKey, JSON.stringify(users));
}

async function hashText(salt, password) {
const data = new TextEncoder().encode(salt + ":" + password);
const digest = await crypto.subtle.digest("SHA-256", data);
const bytes = Array.from(new Uint8Array(digest));
return bytes.map(function (byte) {
return byte.toString(16).padStart(2, "0");
}).join("");
}

function resetRegister() {
registerForm.reset();
registerForm.hidden = false;
registerSuccess.hidden = true;
clearField(fullName, fullNameError);
clearField(registerEmail, registerEmailError);
clearField(registerPassword, registerPasswordError);
clearField(confirmPassword, confirmPasswordError);
clearField(termsCheck, termsError);
updateRuleList("");
}

function resetLoginForm() {
loginForm.reset();
loginForm.hidden = false;
loginSuccess.hidden = true;
clearField(loginEmail, loginEmailError);
clearField(loginPassword, loginPasswordError);
}

tabRegister.addEventListener("click", function () {
showTab("register");
});

tabLogin.addEventListener("click", function () {
showTab("login");
});

wireToggle(document.getElementById("toggleRegisterPassword"), registerPassword);
wireToggle(document.getElementById("toggleConfirmPassword"), confirmPassword);
wireToggle(document.getElementById("toggleLoginPassword"), loginPassword);

watchField(fullName, fullNameError, function () {
return validateName(fullName.value);
});

watchField(registerEmail, registerEmailError, function () {
return validateEmail(registerEmail.value);
});

watchField(registerPassword, registerPasswordError, function () {
return validateRegisterPassword(registerPassword.value);
});

watchField(confirmPassword, confirmPasswordError, function () {
return validateConfirm(confirmPassword.value);
});

watchField(loginEmail, loginEmailError, function () {
return validateEmail(loginEmail.value);
});

watchField(loginPassword, loginPasswordError, function () {
return validateLoginPassword(loginPassword.value);
});

registerPassword.addEventListener("input", function () {
updateRuleList(registerPassword.value);
const confirmTouched = confirmPassword.classList.contains("isInvalid") || confirmPassword.classList.contains("isValid");
if (confirmTouched) {
applyResult(confirmPassword, confirmPasswordError, validateConfirm(confirmPassword.value));
}
});

termsCheck.addEventListener("change", function () {
applyResult(termsCheck, termsError, validateTerms());
});

registerForm.addEventListener("submit", async function (event) {
event.preventDefault();

const results = [
applyResult(fullName, fullNameError, validateName(fullName.value)),
applyResult(registerEmail, registerEmailError, validateEmail(registerEmail.value)),
applyResult(registerPassword, registerPasswordError, validateRegisterPassword(registerPassword.value)),
applyResult(confirmPassword, confirmPasswordError, validateConfirm(confirmPassword.value)),
applyResult(termsCheck, termsError, validateTerms())
];

if (results.includes(false)) {
const firstInvalid = registerForm.querySelector(".isInvalid");
if (firstInvalid) {
firstInvalid.focus();
}
return;
}

const email = registerEmail.value.trim().toLowerCase();
const name = fullName.value.trim();
const users = loadUsers();
const exists = users.some(function (user) {
return user.email === email;
});

if (exists) {
applyResult(registerEmail, registerEmailError, "An account with this email already exists. Try logging in.");
registerEmail.focus();
return;
}

try {
const passwordHash = await hashText(email, registerPassword.value);
users.push({ name: name, email: email, passwordHash: passwordHash });
saveUsers(users);
} catch (error) {
applyResult(registerPassword, registerPasswordError, "This browser could not store the account. Open the page over https or localhost.");
return;
}

lastRegisteredEmail = email;
registerSuccessText.textContent = "Welcome, " + name + ". Your account for " + email + " is ready.";
registerForm.hidden = true;
registerSuccess.hidden = false;
});

goToLogin.addEventListener("click", function () {
resetRegister();
resetLoginForm();
showTab("login");
loginEmail.value = lastRegisteredEmail;
loginPassword.focus();
});

loginForm.addEventListener("submit", async function (event) {
event.preventDefault();

const results = [
applyResult(loginEmail, loginEmailError, validateEmail(loginEmail.value)),
applyResult(loginPassword, loginPasswordError, validateLoginPassword(loginPassword.value))
];

if (results.includes(false)) {
const firstInvalid = loginForm.querySelector(".isInvalid");
if (firstInvalid) {
firstInvalid.focus();
}
return;
}

const email = loginEmail.value.trim().toLowerCase();
const users = loadUsers();
const user = users.find(function (item) {
return item.email === email;
});

let passwordHash = "";

try {
passwordHash = await hashText(email, loginPassword.value);
} catch (error) {
applyResult(loginPassword, loginPasswordError, "This browser could not check the password. Open the page over https or localhost.");
return;
}

if (!user || user.passwordHash !== passwordHash) {
loginEmail.classList.remove("isValid");
loginEmail.classList.add("isInvalid");
applyResult(loginPassword, loginPasswordError, "Email or password is incorrect.");
loginPassword.focus();
return;
}

loginSuccessText.textContent = "Signed in as " + user.name + " using " + user.email + ".";
loginForm.hidden = true;
loginSuccess.hidden = false;
});

resetLogin.addEventListener("click", function () {
resetLoginForm();
loginEmail.focus();
});

showTab("register");
updateRuleList("");