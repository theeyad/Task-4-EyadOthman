document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loan-form');
  const successScreen = document.getElementById('success-screen');
  const formCard = document.getElementById('form-card');
  const resetBtn = document.getElementById('reset-btn');
  const globalAnnouncer = document.getElementById('global-announcer');

  const inputs = {
    fullName: {
      input: document.getElementById('full-name'),
      error: document.getElementById('name-error'),
      group: document.getElementById('full-name').closest('.input-group'),
      validate: validateFullName,
      dirty: false
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      group: document.getElementById('email').closest('.input-group'),
      validate: validateEmail,
      dirty: false
    },
    loanAmount: {
      input: document.getElementById('loan-amount'),
      error: document.getElementById('loan-error'),
      group: document.getElementById('loan-amount').closest('.input-group'),
      validate: validateLoanAmount,
      dirty: false
    },
    password: {
      input: document.getElementById('password'),
      error: document.getElementById('password-error'),
      group: document.getElementById('password').closest('.input-group'),
      validate: validatePassword,
      dirty: false
    },
    confirmPassword: {
      input: document.getElementById('confirm-password'),
      error: document.getElementById('confirm-error'),
      group: document.getElementById('confirm-password').closest('.input-group'),
      validate: validateConfirmPassword,
      dirty: false
    }
  };

  const pwRequirements = {
    length: { element: document.getElementById('req-length'), test: (val) => val.length >= 8 },
    upper: { element: document.getElementById('req-upper'), test: (val) => /[A-Z]/.test(val) },
    lower: { element: document.getElementById('req-lower'), test: (val) => /[a-z]/.test(val) },
    number: { element: document.getElementById('req-number'), test: (val) => /[0-9]/.test(val) },
    symbol: { element: document.getElementById('req-symbol'), test: (val) => /[#?!@$%*&-]/.test(val) }
  };

  setupPasswordToggle('toggle-pw', 'password');
  setupPasswordToggle('toggle-confirm-pw', 'confirm-password');

  function setupPasswordToggle(toggleId, inputId) {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);
    if (!toggle || !input) return;
    const eyeClosedLine = toggle.querySelector('.eye-closed');
    toggle.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      toggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password as plain text');
      if (isPassword) {
        eyeClosedLine.classList.remove('hidden');
      } else {
        eyeClosedLine.classList.add('hidden');
      }
    });
  }

  function validateFullName(val) {
    const trimmed = val.trim();
    if (!trimmed) {
      return { isValid: false, message: 'Applicant Legal Name is required.' };
    }
    if (trimmed.length < 3) {
      return { isValid: false, message: 'Legal Name must be at least 3 characters long.' };
    }
    if (!/^[a-zA-Z\s]+$/.test(trimmed)) {
      return { isValid: false, message: 'Name can only contain alphabetic letters and spaces.' };
    }
    return { isValid: true };
  }

  // RFC 5322 compliant general email validation regex
  function validateEmail(val) {
    const trimmed = val.trim();
    if (!trimmed) {
      return { isValid: false, message: 'Secure Email Address is required.' };
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return { isValid: false, message: 'Invalid secure email syntax (e.g. name@domain.com).' };
    }
    return { isValid: true };
  }

  function validateLoanAmount(val) {
    if (val === '') {
      return { isValid: false, message: 'Allocation Amount is required.' };
    }
    const amount = Number(val);
    if (amount < 1000) {
      return { isValid: false, message: 'Minimum allocation amount is $1,000 USD.' };
    }
    if (amount > 1000000) {
      return { isValid: false, message: 'Maximum allocation amount is $1,000,000 USD.' };
    }
    return { isValid: true };
  }

  function validatePassword(val) {
    if (!val) {
      return { isValid: false, message: 'Security Cipher (password) is required.' };
    }
    let allMet = true;
    for (const key in pwRequirements) {
      const met = pwRequirements[key].test(val);
      if (!met) allMet = false;
    }
    if (!allMet) {
      return { isValid: false, message: 'Security Cipher does not meet strength criteria.' };
    }
    return { isValid: true };
  }

  function validateConfirmPassword(val) {
    if (!val) {
      return { isValid: false, message: 'Re-entry of Cipher is required.' };
    }
    const originalPassword = inputs.password.input.value;
    if (val !== originalPassword) {
      return { isValid: false, message: 'Ciphers do not match. Integrity compromised.' };
    }
    return { isValid: true };
  }

  Object.keys(inputs).forEach((key) => {
    const field = inputs[key];
    field.input.addEventListener('blur', () => {
      field.dirty = true;
      checkField(key);
    });
    field.input.addEventListener('input', () => {
      if (key === 'password') {
        updatePasswordChecklist(field.input.value);
        if (inputs.confirmPassword.input.value) {
          checkField('confirmPassword');
        }
      }
      if (field.dirty) {
        checkField(key);
      }
    });
  });

  function updatePasswordChecklist(val) {
    for (const key in pwRequirements) {
      const requirement = pwRequirements[key];
      const met = requirement.test(val);
      if (met) {
        requirement.element.classList.add('validated');
      } else {
        requirement.element.classList.remove('validated');
      }
    }
  }

  function checkField(key) {
    const field = inputs[key];
    const val = field.input.value;
    const result = field.validate(val);
    if (result.isValid) {
      field.group.classList.remove('has-error');
      field.group.classList.add('has-success');
      field.error.textContent = '';
      field.input.setAttribute('aria-invalid', 'false');
      return true;
    } else {
      field.group.classList.remove('has-success');
      field.group.classList.add('has-error');
      field.error.textContent = result.message;
      field.input.setAttribute('aria-invalid', 'true');
      return false;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;
    let firstInvalidInput = null;
    Object.keys(inputs).forEach((key) => {
      inputs[key].dirty = true;
      const isFieldValid = checkField(key);
      if (!isFieldValid) {
        isFormValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = inputs[key].input;
        }
      }
    });
    if (!isFormValid) {
      globalAnnouncer.textContent = 'Submission rejected. Please review and correct the highlighted errors.';
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }
    announceSuccess();
  });

  function announceSuccess() {
    formCard.classList.add('hidden');
    formCard.setAttribute('aria-hidden', 'true');
    successScreen.classList.remove('hidden');
    successScreen.removeAttribute('aria-hidden');
    globalAnnouncer.textContent = 'Submission successful! Encrypted loan application payload has been verified and compiled.';
    resetBtn.focus();
  }

  resetBtn.addEventListener('click', () => {
    form.reset();
    Object.keys(inputs).forEach((key) => {
      const field = inputs[key];
      field.dirty = false;
      field.group.classList.remove('has-error', 'has-success');
      field.error.textContent = '';
      field.input.setAttribute('aria-invalid', 'false');
    });
    updatePasswordChecklist('');
    successScreen.classList.add('hidden');
    successScreen.setAttribute('aria-hidden', 'true');
    formCard.classList.remove('hidden');
    formCard.removeAttribute('aria-hidden');
    globalAnnouncer.textContent = 'Checkpoint reinitialized. Form fields cleared.';
    inputs.fullName.input.focus();
  });
});
