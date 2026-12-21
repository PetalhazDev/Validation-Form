# Entry Desk: Form Validation System

A responsive registration and login interface built with plain HTML, CSS and JavaScript. Every field is checked in the browser before anything is submitted, errors appear next to the field that caused them, and both forms finish with a clear success state.

The project has no dependencies and no build step. Open `index.html` and it runs.

## Features

* Registration form with full name, email, password, confirm password and a terms checkbox
* Login form with email and password
* Email validation that checks format, spaces and repeated dots
* Password validation with a live checklist that updates on every keystroke
* Show and Hide toggle on every password field
* Error messages placed directly under the field they belong to
* Success states for both registration and login
* Duplicate email detection during registration
* Registered accounts saved in the browser, with passwords stored as hashes and never as plain text
* Fully responsive layout for phones, tablets and desktops
* Keyboard friendly, with visible focus outlines and labelled fields

## Tech Stack

* HTML5 for structure
* CSS3 for all styling, kept in one external stylesheet with no inline styles and no gradients
* JavaScript (ES6) for validation, rendering and state
* Web Crypto API for password hashing
* localStorage for saving accounts in the browser

## Project Structure

* `index.html` holds the page structure, both forms, the password rules list and the success panels
* `styles.css` holds every style rule, including the responsive breakpoints
* `script.js` holds all validation logic, tab switching, password toggles and account storage
* `README.md` is this file

## Getting Started

1. Clone the repository.

```
git clone https://github.com/PetalhazDev/YOUR_REPOSITORY_NAME.git
```

2. Open the project folder.

```
cd YOUR_REPOSITORY_NAME
```

3. Open `index.html` in your browser. You can also serve the folder with a local server such as the VS Code Live Server extension, or run `npx serve` in the folder.

Password hashing needs a secure context, so the page must be opened from `https`, from `localhost`, or directly as a local file in most browsers. If a browser blocks hashing, the forms show an explanatory error instead of failing silently.

## How Validation Works

Each field is checked when you leave it. After that, it is checked again on every keystroke, so errors clear the moment you fix them. When you press submit, every field is checked at once, all errors appear together, and focus moves to the first field that needs attention.

Registration rules:

* Full name is required and needs at least 2 characters
* Email is required and must look like name@example.com, with no spaces and no repeated dots
* Password must be 8 to 64 characters and include an uppercase letter, a lowercase letter, a number and a symbol
* Confirm password must match the password exactly
* The terms checkbox must be ticked
* An email that is already registered is rejected

Login rules:

* Email is required and must be valid
* Password is required
* A wrong email or wrong password both show the same message, so the form never reveals which emails have accounts

## Security Notes

This project is a frontend practice build, and it is important to be clear about its limits.

* Accounts live in the browser's localStorage, so anyone with access to the device can read, copy or delete them
* Passwords are hashed with SHA 256 and salted with the email address before saving, which is better than plain text but is not a replacement for a server side system
* There is no rate limiting, account lockout or session handling
* Client side validation improves the experience but can always be bypassed, so a real application must repeat every check on a server

Do not use real passwords while testing.

## Design Decisions

* A strict no inline CSS rule, with all styling in `styles.css`
* No gradients, no emoji and no decorative graphics that carry no meaning
* A flat colour palette with strong contrast so errors, valid fields and focus states are easy to tell apart
* Password rules shown as a live checklist, so users see what is missing before they submit
* Native HTML validation switched off with `novalidate`, so the custom messages are the only ones shown

## Roadmap

The current version covers the frontend only. Planned next steps:

* A Node.js and Express backend with MongoDB for real account storage
* Password hashing with bcrypt on the server
* Login sessions with JSON Web Tokens and a remember me option
* Email verification after registration
* Forgot password and reset password flow
* Rate limiting and security headers
* Deployment on Render

## Author

Built by Babatunde Peter.

GitHub: [PetalhazDev](https://github.com/PetalhazDev)
