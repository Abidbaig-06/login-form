# NexusAuth - Modern Authentication & Login Portal

A modern, responsive, accessible, and interactive Login and Sign Up interface built with vanilla **HTML5**, **CSS3**, and **JavaScript**.

---

## 🌟 Key Features

- **Modern Visual Design & Glassmorphism**:
  - Glassmorphic card styling with backdrop blur and animated ambient glowing background.
  - Smooth micro-interactions, button hover lifts, and responsive card entrance animations.
  - Clean Google Fonts typography using `Plus Jakarta Sans`.

- **Theme Switcher (Dark & Light Mode)**:
  - Supports both Dark and Light themes with dynamic CSS variables.
  - Auto-detects system `prefers-color-scheme` on first load.
  - Persists user preferences using `localStorage`.

- **Form UX & Accessibility Best Practices**:
  - Semantic HTML5 `<form>` with appropriate `autocomplete="username"` and `autocomplete="current-password"`.
  - Virtual keyboard hints with `inputmode="email"`, `enterkeyhint="next"`, and `enterkeyhint="done"`.
  - Accessible password visibility toggle with live `aria-pressed` state and SVG eye indicators.
  - Interactive password strength meter for registration.

- **Real-Time Client-Side Validation**:
  - Validates email formatting and minimum password requirements.
  - Non-intrusive error feedback that clears dynamically as the user types.
  - Tactile card shake animation on submitting invalid forms.

- **Simulated Authentication Flow**:
  - Dynamic button loading spinners on submission.
  - Floating toast notification system (Success, Error, Info alerts).
  - Native `<dialog>` modal popup for the "Forgot Password" flow.
  - Mock Social SSO buttons for Google and GitHub.

---

## 📁 File Structure

```text
├── index.html       # Semantic HTML5 markup with icons & modal structure
├── style.css        # CSS variables, themes, responsive layout, animations
├── script.js       # Form validation, theme persistence, tabs, toasts & modal logic
└── README.md        # Project documentation
```

---

## 🚀 How to Run Locally

You can run this project simply by opening `index.html` in any modern web browser or using a lightweight HTTP server:

### Option 1: Direct File Open
Double click or right-click `index.html` and select **Open with Chrome / Edge / Firefox**.

### Option 2: Live Server (VS Code / CLI)
If using VS Code, right-click `index.html` and choose **Open with Live Server**.
Or run with `npx serve`:
```bash
npx serve .
```

---

## 🛠️ Customization

- **Change Brand Name & Logo**: Update the `<header class="app-header">` in [`index.html`](file:///e:/MERN%20Stack/project%233/index.html).
- **Modify Color Palette**: Adjust `--color-primary`, `--bg-main`, and `--bg-card` in [`style.css`](file:///e:/MERN%20Stack/project%233/style.css).
- **Backend Integration**: Replace the `setTimeout` simulated delay in [`script.js`](file:///e:/MERN%20Stack/project%233/script.js) with real `fetch()` or `axios` API calls to your authentication server (e.g., Node/Express, Firebase, Supabase, or OAuth2).

