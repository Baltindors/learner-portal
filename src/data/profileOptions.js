import { professionsList, therapeuticAreasList } from './activities';

export const settingsList = [
  'Academic Medical Center',
  'Community Hospital',
  'Hospital / Health System',
  'Private Practice',
  'Ambulatory / Outpatient Clinic',
  'Retail / Community Pharmacy',
  'Long-Term Care',
  'Government / Public Health',
  'Industry',
  'Other'
];

export const profileOptions = {
  professions: [...professionsList, 'Nurse Practitioner', 'Other'],
  specialties: [...therapeuticAreasList, 'N/A', 'Other'],
  settings: settingsList
};
