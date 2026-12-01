import { ref, computed } from 'vue';

// Mock stand-in for the Laravel Passport session: 'none' | 'muid' (soft login) | 'full' (bearer token)
const STORAGE_KEY = 'mockAuthSession';

const readSession = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored?.type === 'full' && stored.token) return stored;
    if (stored?.type === 'muid' && stored.muidHash) return stored;
  } catch {
    // fall through to a signed-out session
  }
  return { type: 'none' };
};

const session = ref(readSession());

const persist = () => {
  if (session.value.type === 'none') localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, JSON.stringify(session.value));
};

const createMockToken = () => {
  const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `mock-passport-${random}`;
};

const isFullySignedIn = computed(() => session.value.type === 'full' && Boolean(session.value.token));
const isSoftSignedIn = computed(() => session.value.type === 'muid');

const setSoftLogin = (muidHash) => {
  if (isFullySignedIn.value) return;
  session.value = { type: 'muid', muidHash };
  persist();
};

const loginFull = () => {
  session.value = { type: 'full', token: createMockToken(), issuedAt: new Date().toISOString() };
  persist();
};

const logout = () => {
  session.value = { type: 'none' };
  persist();
};

export const getAccessToken = () => (isFullySignedIn.value ? session.value.token : null);

export function useAuth() {
  return {
    session,
    isFullySignedIn,
    isSoftSignedIn,
    setSoftLogin,
    loginFull,
    logout,
    getAccessToken
  };
}
