const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const FORMAT_CHECKS = {
  email: {
    test: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
    message: 'Enter a valid email address.'
  },
  zip: {
    test: value => /^\d{5}(-\d{4})?$/.test(value),
    message: 'Enter a 5-digit ZIP code (or ZIP+4).'
  },
  npi: {
    test: value => /^\d{10}$/.test(value),
    message: 'NPI must be exactly 10 digits.'
  },
  // NABP e-Profile IDs are numeric; the 7-digit ceiling is an assumption to confirm with the NABP spec.
  nabp: {
    test: value => /^\d{1,7}$/.test(value),
    message: 'NABP e-Profile ID must be numeric (up to 7 digits).'
  },
  phone: {
    test: value => /^[\d\s().+-]+$/.test(value) && value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 15,
    message: 'Enter a valid phone number, including area code.'
  },
  date: {
    test: value => isValidBirthDate(value),
    message: 'Enter a valid date of birth.'
  }
};

export const isBlank = value => value === null || value === undefined || String(value).trim() === '';

export const normalizeValue = value => (isBlank(value) ? null : String(value).trim());

export function parseIsoDate(value) {
  const match = ISO_DATE.exec(value ?? '');
  if (!match) return null;

  const [year, month, day] = match.slice(1).map(Number);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth) return null;

  return { year, month, day };
}

export const todayIso = () => {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

function isValidBirthDate(value) {
  const parsed = parseIsoDate(value);
  return Boolean(parsed) && parsed.year >= 1900 && value <= todayIso();
}

// Month/day for NABP CPE Monitor reporting, read from the stored ISO string to avoid timezone shifts.
export function getNabpBirthMonthDay(dateOfBirth) {
  const parsed = parseIsoDate(dateOfBirth);
  if (!parsed) return null;
  return {
    month: parsed.month,
    day: parsed.day,
    mmdd: `${String(parsed.month).padStart(2, '0')}${String(parsed.day).padStart(2, '0')}`
  };
}

export function validateValue(value, rules = {}) {
  const normalized = normalizeValue(value);

  if (normalized === null) {
    return rules.required ? 'This field is required.' : null;
  }
  if (rules.maxLength && normalized.length > rules.maxLength) {
    return `Must be ${rules.maxLength} characters or fewer.`;
  }
  const format = rules.format && FORMAT_CHECKS[rules.format];
  if (format && !format.test(normalized)) {
    return format.message;
  }
  return null;
}

export function validateProfile(values, fields) {
  const errors = {};
  for (const field of fields) {
    const message = validateValue(values[field.key], field.rules);
    if (message) errors[field.key] = message;
  }
  return errors;
}
