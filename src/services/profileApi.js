import { reactive } from 'vue';
import { getAccessToken } from '../composables/useAuth';
import { PROFILE_FIELDS, PROFILE_FIELD_KEYS } from '../config/profileSchema';
import { normalizeValue, validateValue } from '../utils/profileValidation';

// Mock of the Laravel v1/auth profile endpoints; keys mirror the user table columns.
const STORAGE_KEY = 'mockLearnerProfile';
const LATENCY_MS = 800;

const SEED_PROFILE = {
  id: 'lrn_10482',
  first_name: 'Lena',
  last_name: 'Santos',
  nickname: null,
  date_of_birth: '1986-04-12',
  email: 'lena.santos@example.org',
  profession: 'Pharmacist',
  specialty: 'Oncology',
  setting: 'Hospital / Health System',
  npi_number: null,
  nabp_id: '2104587',
  zip: '10016',
  company: 'Memorial Health',
  phone: null,
  updated_at: '2026-10-14T15:22:00.000Z'
};

export const mockApiSettings = reactive({
  failRequests: false,
  enforceProfileInSurvey: true
});

export class ApiError extends Error {
  constructor(status, message, errors = {}) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

const delay = () => new Promise(resolve => setTimeout(resolve, LATENCY_MS));

const readStore = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && typeof stored === 'object') return { ...SEED_PROFILE, ...stored };
  } catch {
    // fall back to the seed record
  }
  return { ...SEED_PROFILE };
};

const writeStore = (record) => localStorage.setItem(STORAGE_KEY, JSON.stringify(record));

const authorize = () => {
  if (!getAccessToken()) {
    throw new ApiError(401, 'A full sign-in is required to access your profile.');
  }
  if (mockApiSettings.failRequests) {
    throw new ApiError(503, 'The profile service is temporarily unavailable. Please try again.');
  }
};

export async function fetchProfile() {
  await delay();
  authorize();
  return readStore();
}

export async function updateProfile(patch) {
  await delay();
  authorize();

  const updates = {};
  const errors = {};
  for (const [key, value] of Object.entries(patch ?? {})) {
    if (!PROFILE_FIELD_KEYS.includes(key)) continue;
    const message = validateValue(value, PROFILE_FIELDS[key].rules);
    if (message) errors[key] = message;
    else updates[key] = normalizeValue(value);
  }

  if (Object.keys(errors).length) {
    throw new ApiError(422, 'Some fields need attention.', errors);
  }

  const record = { ...readStore(), ...updates, updated_at: new Date().toISOString() };
  writeStore(record);
  return { ...record };
}

export function resetMockProfile() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getStoredProfile() {
  return readStore();
}

export function clearProfessionalDetails() {
  const record = {
    ...readStore(),
    profession: null,
    specialty: null,
    setting: null,
    updated_at: new Date().toISOString()
  };
  writeStore(record);
  return record;
}

export function saveProfileDetailsSync({ profession, specialty, setting }) {
  const record = {
    ...readStore(),
    profession: normalizeValue(profession),
    specialty: normalizeValue(specialty),
    setting: normalizeValue(setting),
    updated_at: new Date().toISOString()
  };
  writeStore(record);
  return record;
}
