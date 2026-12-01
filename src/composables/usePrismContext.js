import { ref, computed } from 'vue';
import { START_LOCATION } from 'vue-router';
import { getProjectFlags } from '../data/projectFlags';

const STORAGE_KEY = 'prismContext';
const PRISM_HOSTS = ['healthcareimprovement.care'];

const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
const isPrismHost = PRISM_HOSTS.some(host => hostname === host || hostname.endsWith(`.${host}`));

const prismFlag = ref(sessionStorage.getItem(STORAGE_KEY) === 'true');

const isPrism = computed(() => isPrismHost || prismFlag.value);

const setPrismContext = (enabled) => {
  prismFlag.value = enabled;
  if (enabled) sessionStorage.setItem(STORAGE_KEY, 'true');
  else sessionStorage.removeItem(STORAGE_KEY);
};

export function syncPrismFromRoute(to, from) {
  if (to.query.context === 'prism') {
    setPrismContext(true);
  } else if (to.query.context === 'prime') {
    setPrismContext(false);
  } else if (from === START_LOCATION && typeof to.params.id === 'string') {
    if (getProjectFlags(to.params.id).legal_domain_footer) setPrismContext(true);
  }
}

export function usePrismContext() {
  return {
    isPrism,
    isPrismHost,
    setPrismContext
  };
}
