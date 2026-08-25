/**
 * Modern Authentication & Login Portal JavaScript
 * Features: Form validation, Theme switching, Dynamic tabs,
 * Password visibility toggling, Password strength meter,
 * Async submission simulation, Congratulations Success View,
 * Confetti effects, Dialog modal, and Toast notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // DOM Elements
  // ==========================================================================
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const authCard = document.getElementById('authCard');
  const tabContainer = document.querySelector('.tab-container');

  // Tabs & Panels
  const tabSignIn = document.getElementById('tabSignIn');
  const tabSignUp = document.getElementById('tabSignUp');
  const signInPanel = document.getElementById('signInFormPanel');
  const signUpPanel = document.getElementById('signUpFormPanel');
  const switchToSignUp = document.getElementById('switchToSignUp');
  const switchToSignIn = document.getElementById('switchToSignIn');

  // Congratulations Panel
  const congratulationsPanel = document.getElementById('congratulationsPanel');
  const congratsTitle = document.getElementById('congratsTitle');
  const congratsSubtitle = document.getElementById('congratsSubtitle');
  const congratsAvatar = document.getElementById('congratsAvatar');
  const congratsUserName = document.getElementById('congratsUserName');
  const congratsUserEmail = document.getElementById('congratsUserEmail');
  const congratsDashboardBtn = document.getElementById('congratsDashboardBtn');
  const congratsLogoutBtn = document.getElementById('congratsLogoutBtn');
  const confettiContainer = document.getElementById('confettiContainer');

  // Forms
  const signInForm = document.getElementById('signInForm');
  const signUpForm = document.getElementById('signUpForm');
  const forgotForm = document.getElementById('forgotForm');

  // Sign In Inputs
  const signInEmail = document.getElementById('signInEmail');
  const signInPassword = document.getElementById('signInPassword');
  const signInEmailError = document.getElementById('signInEmailError');
  const signInPasswordError = document.getElementById('signInPasswordError');
  const signInSubmitBtn = document.getElementById('signInSubmitBtn');
  const toggleSignInPassword = document.getElementById('toggleSignInPassword');

  // Sign Up Inputs
  const signUpName = document.getElementById('signUpName');
  const signUpEmail = document.getElementById('signUpEmail');
  const signUpPassword = document.getElementById('signUpPassword');
  const agreeTerms = document.getElementById('agreeTerms');
  const signUpNameError = document.getElementById('signUpNameError');
  const signUpEmailError = document.getElementById('signUpEmailError');
  const signUpPasswordError = document.getElementById('signUpPasswordError');
  const termsError = document.getElementById('termsError');
  const signUpSubmitBtn = document.getElementById('signUpSubmitBtn');
  const toggleSignUpPassword = document.getElementById('toggleSignUpPassword');
  const strengthFill = document.getElementById('strengthFill');
  const strengthLabel = document.getElementById('strengthLabel');

  // Forgot Password Dialog
  const forgotModal = document.getElementById('forgotModal');
  const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
  const closeForgotModal = document.getElementById('closeForgotModal');
  const forgotEmail = document.getElementById('forgotEmail');
  const forgotEmailError = document.getElementById('forgotEmailError');
  const forgotSubmitBtn = document.getElementById('forgotSubmitBtn');

  // Toast Container
  const toastContainer = document.getElementById('toastContainer');

  // ==========================================================================
  // 1. Theme Management (Dark / Light)
  // ==========================================================================
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');

    setTheme(initialTheme);
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    showToast('Theme Changed', `Switched to ${nextTheme} mode.`, 'info');
  });

  initTheme();

  // ==========================================================================
  // 2. Tab Navigation (Sign In vs Sign Up)
  // ==========================================================================
  function switchTab(target) {
    tabContainer.hidden = false;
    congratulationsPanel.hidden = true;
    congratulationsPanel.classList.remove('active');

    if (target === 'signin') {
      tabSignIn.classList.add('active');
      tabSignIn.setAttribute('aria-selected', 'true');
      tabSignUp.classList.remove('active');
      tabSignUp.setAttribute('aria-selected', 'false');

      signInPanel.hidden = false;
      signInPanel.classList.add('active');
      signUpPanel.hidden = true;
      signUpPanel.classList.remove('active');
      clearAllErrors();
    } else {
      tabSignUp.classList.add('active');
      tabSignUp.setAttribute('aria-selected', 'true');
      tabSignIn.classList.remove('active');
      tabSignIn.setAttribute('aria-selected', 'false');

      signUpPanel.hidden = false;
      signUpPanel.classList.add('active');
      signInPanel.hidden = true;
      signInPanel.classList.remove('active');
      clearAllErrors();
    }
  }

  tabSignIn.addEventListener('click', () => switchTab('signin'));
  tabSignUp.addEventListener('click', () => switchTab('signup'));
  switchToSignUp.addEventListener('click', () => switchTab('signup'));
  switchToSignIn.addEventListener('click', () => switchTab('signin'));

  // ==========================================================================
  // 3. Password Visibility Toggle
  // ==========================================================================
  function setupPasswordToggle(toggleBtn, passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const isPressed = toggleBtn.getAttribute('aria-pressed') === 'true';
      const newType = isPressed ? 'password' : 'text';
      
      passwordInput.setAttribute('type', newType);
      toggleBtn.setAttribute('aria-pressed', String(!isPressed));
      toggleBtn.setAttribute('title', isPressed ? 'Show password' : 'Hide password');
    });
  }

  setupPasswordToggle(toggleSignInPassword, signInPassword);
  setupPasswordToggle(toggleSignUpPassword, signUpPassword);

  // ==========================================================================
  // 4. Validation Helpers & Playful Runaway Button Logic
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  function showError(inputEl, errorEl, message) {
    if (inputEl) inputEl.classList.add('is-invalid');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove('is-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  }

  function clearAllErrors() {
    document.querySelectorAll('.form-input').forEach(input => input.classList.remove('is-invalid'));
    document.querySelectorAll('.error-msg').forEach(msg => {
      msg.textContent = '';
      msg.classList.remove('visible');
    });
  }

  function triggerShake() {
    authCard.classList.remove('shake-animation');
    // Force reflow
    void authCard.offsetWidth;
    authCard.classList.add('shake-animation');
  }

  // Check if Sign In credentials are provided
  function isSignInFilled() {
    const emailVal = signInEmail.value.trim();
    const passVal = signInPassword.value.trim();
    return emailVal.length > 0 && passVal.length > 0;
  }

    const val = signUpPassword.value;
    
    if (!val) {
      strengthFill.className = 'strength-bar-fill';
      strengthLabel.textContent = 'Password strength';
      return;
    }

    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    strengthFill.className = 'strength-bar-fill';

    if (score <= 1) {
      strengthFill.classList.add('strength-fill-weak');
      strengthLabel.textContent = 'Weak password';
      strengthLabel.style.color = 'var(--color-danger)';
    } else if (score === 2 || score === 3) {
      strengthFill.classList.add('strength-fill-medium');
      strengthLabel.textContent = 'Medium password';
      strengthLabel.style.color = 'var(--color-warning)';
    } else {
      strengthFill.classList.add('strength-fill-strong');
      strengthLabel.textContent = 'Strong password';
      strengthLabel.style.color = 'var(--color-success)';
    }
  });

  // ==========================================================================
  // 6. Congratulations Screen Controller
  // ==========================================================================
  function showCongratulations({ name, email, mode = 'signin' }) {
    // Hide tabs & form panels
    tabContainer.hidden = true;
    signInPanel.hidden = true;
    signUpPanel.hidden = true;

    // Display congratulations panel
    congratulationsPanel.hidden = false;
    congratulationsPanel.classList.add('active');

    // Populate data
    const displayName = name || email.split('@')[0];
    const initial = displayName.charAt(0).toUpperCase();

    if (mode === 'signup') {
      congratsTitle.textContent = `Welcome, ${displayName}! 🎉`;
      congratsSubtitle.textContent = 'Your account was created successfully. You are now logged in.';
    } else {
      congratsTitle.textContent = `Congratulations! 🎉`;
      congratsSubtitle.textContent = `Welcome back, ${displayName}. You have successfully signed in.`;
    }

    congratsAvatar.textContent = initial;
    congratsUserName.textContent = displayName;
    congratsUserEmail.textContent = email;

    // Trigger celebratory confetti
    launchConfetti();
  }

  // Confetti Particle Generator
  function launchConfetti() {
    confettiContainer.innerHTML = '';
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'];
    const pieceCount = 35;

    for (let i = 0; i < pieceCount; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 0.6}s`;
      piece.style.setProperty('--fall-x', `${(Math.random() - 0.5) * 160}px`);
      piece.style.setProperty('--fall-r', `${Math.random() * 720}deg`);
      confettiContainer.appendChild(piece);
    }
  }

  // Action: Dashboard Button
  congratsDashboardBtn.addEventListener('click', () => {
    showToast('Dashboard Access', 'Redirecting to your personalized dashboard...', 'success');
  });

  // Action: Logout / Return to Login
  congratsLogoutBtn.addEventListener('click', () => {
    signInForm.reset();
    signUpForm.reset();
    strengthFill.className = 'strength-bar-fill';
    strengthLabel.textContent = 'Password strength';
    switchTab('signin');
    showToast('Logged Out', 'You have been signed out successfully.', 'info');
  });

  // ==========================================================================
  // 7. Sign In Submission
  // ==========================================================================
  signInForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;
    const emailVal = signInEmail.value.trim();
    const passVal = signInPassword.value;

    if (!emailVal) {
      showError(signInEmail, signInEmailError, 'Email address is required.');
      isValid = false;
    } else if (!EMAIL_REGEX.test(emailVal)) {
      showError(signInEmail, signInEmailError, 'Please enter a valid email address.');
      isValid = false;
    }

    if (!passVal) {
      showError(signInPassword, signInPasswordError, 'Password is required.');
      isValid = false;
    }

    if (!isValid) {
      triggerShake();
      return;
    }

    // Simulate Network Request
    setButtonLoading(signInSubmitBtn, true);

    setTimeout(() => {
      setButtonLoading(signInSubmitBtn, false);
      const inferredName = emailVal.split('@')[0].replace(/[._-]/g, ' ');
      const capitalizedName = inferredName.charAt(0).toUpperCase() + inferredName.slice(1);

      showCongratulations({
        name: capitalizedName,
        email: emailVal,
        mode: 'signin'
      });
    }, 1000);
  });

  // ==========================================================================
  // 8. Sign Up Submission
  // ==========================================================================
  signUpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;
    const nameVal = signUpName.value.trim();
    const emailVal = signUpEmail.value.trim();
    const passVal = signUpPassword.value;
    const termsChecked = agreeTerms.checked;

    if (!nameVal) {
      showError(signUpName, signUpNameError, 'Please enter your full name.');
      isValid = false;
    }

    if (!emailVal) {
      showError(signUpEmail, signUpEmailError, 'Email address is required.');
      isValid = false;
    } else if (!EMAIL_REGEX.test(emailVal)) {
      showError(signUpEmail, signUpEmailError, 'Please enter a valid email address.');
      isValid = false;
    }

    if (!passVal) {
      showError(signUpPassword, signUpPasswordError, 'Password is required.');
      isValid = false;
    } else if (passVal.length < 8) {
      showError(signUpPassword, signUpPasswordError, 'Password must be at least 8 characters long.');
      isValid = false;
    }

    if (!termsChecked) {
      showError(null, termsError, 'You must accept the terms & privacy policy.');
      isValid = false;
    }

    if (!isValid) {
      triggerShake();
      return;
    }

    // Simulate Account Creation
    setButtonLoading(signUpSubmitBtn, true);

    setTimeout(() => {
      setButtonLoading(signUpSubmitBtn, false);
      showCongratulations({
        name: nameVal,
        email: emailVal,
        mode: 'signup'
      });
    }, 1100);
  });

  // ==========================================================================
  // 9. Forgot Password Dialog & Flow
  // ==========================================================================
  forgotPasswordBtn.addEventListener('click', () => {
    forgotEmail.value = signInEmail.value || '';
    clearError(forgotEmail, forgotEmailError);
    if (typeof forgotModal.showModal === 'function') {
      forgotModal.showModal();
    } else {
      forgotModal.setAttribute('open', '');
    }
  });

  closeForgotModal.addEventListener('click', () => {
    if (typeof forgotModal.close === 'function') {
      forgotModal.close();
    } else {
      forgotModal.removeAttribute('open');
    }
  });

  // Close when clicking outside dialog content
  forgotModal.addEventListener('click', (e) => {
    const dialogDimensions = forgotModal.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      forgotModal.close();
    }
  });

  forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailVal = forgotEmail.value.trim();

    if (!emailVal) {
      showError(forgotEmail, forgotEmailError, 'Please enter your registered email address.');
      return;
    } else if (!EMAIL_REGEX.test(emailVal)) {
      showError(forgotEmail, forgotEmailError, 'Please enter a valid email address.');
      return;
    }

    setButtonLoading(forgotSubmitBtn, true);

    setTimeout(() => {
      setButtonLoading(forgotSubmitBtn, false);
      forgotModal.close();
      forgotForm.reset();
      showToast('Reset Link Sent', `Password reset instructions sent to ${emailVal}`, 'info');
    }, 1000);
  });

  // ==========================================================================
  // 10. Button Loading State Utility
  // ==========================================================================
  function setButtonLoading(btn, isLoading) {
    if (isLoading) {
      btn.classList.add('is-loading');
      btn.disabled = true;
    } else {
      btn.classList.remove('is-loading');
      btn.disabled = false;
    }
  }

  // ==========================================================================
  // 11. Toast Notifications System
  // ==========================================================================
  function showToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>`;
    } else if (type === 'error') {
      iconSvg = `
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="15" y1="9" x2="9" y2="15"></line>
          <line x1="9" y1="9" x2="15" y2="15"></line>
        </svg>`;
    } else {
      iconSvg = `
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <div class="toast-body">
        <div class="toast-title">${escapeHtml(title)}</div>
        <div class="toast-desc">${escapeHtml(message)}</div>
      </div>
    `;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toastContainer.contains(toast)) {
          toastContainer.removeChild(toast);
        }
      }, 400);
    }, 4000);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }
});
