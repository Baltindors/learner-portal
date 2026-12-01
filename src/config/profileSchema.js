export const PROFILE_MODES = {
  PRIME: 'prime',
  PRISM: 'prism'
};

export const PROFILE_FIELDS = {
  first_name: {
    label: 'First Name',
    type: 'text',
    autocomplete: 'given-name',
    rules: { required: true, maxLength: 50 }
  },
  last_name: {
    label: 'Last Name',
    type: 'text',
    autocomplete: 'family-name',
    rules: { required: true, maxLength: 50 }
  },
  nickname: {
    label: 'Nickname',
    type: 'text',
    autocomplete: 'nickname',
    rules: { maxLength: 50 }
  },
  date_of_birth: {
    label: 'Date of Birth',
    type: 'date',
    autocomplete: 'bday',
    helper: 'Only your birth month and day are shared with NABP for CPE reporting.',
    rules: { format: 'date' }
  },
  email: {
    label: 'Email',
    type: 'email',
    autocomplete: 'email',
    colSpan: 2,
    rules: { required: true, format: 'email', maxLength: 254 }
  },
  profession: {
    label: 'Profession',
    type: 'select',
    optionsSource: 'professions',
    rules: { required: true }
  },
  specialty: {
    label: 'Specialty',
    type: 'select',
    optionsSource: 'specialties',
    rules: { required: true }
  },
  setting: {
    label: 'Setting',
    type: 'select',
    optionsSource: 'settings',
    colSpan: 2,
    rules: { required: true }
  },
  npi_number: {
    label: 'NPI Number',
    type: 'text',
    inputmode: 'numeric',
    maxLength: 10,
    placeholder: '10-digit NPI',
    helper: 'Your 10-digit National Provider Identifier, used to report CME credit.',
    rules: { format: 'npi' }
  },
  nabp_id: {
    label: 'NABP ID',
    type: 'text',
    inputmode: 'numeric',
    maxLength: 7,
    placeholder: 'NABP e-Profile ID',
    helper: 'Your NABP e-Profile ID plus your date of birth (month and day) let us report CPE credit to CPE Monitor automatically.',
    rules: { format: 'nabp' }
  },
  zip: {
    label: 'Zip Code',
    type: 'text',
    inputmode: 'numeric',
    autocomplete: 'postal-code',
    maxLength: 10,
    rules: { required: true, format: 'zip' }
  },
  company: {
    label: 'Company/Organization',
    type: 'text',
    autocomplete: 'organization',
    rules: { maxLength: 100 }
  },
  phone: {
    label: 'Phone Number',
    type: 'tel',
    autocomplete: 'tel',
    helper: 'Used for optional event text message reminders.',
    rules: { format: 'phone' }
  }
};

export const PROFILE_FIELD_KEYS = Object.keys(PROFILE_FIELDS);

const PRIME_SECTIONS = [
  {
    id: 'personal',
    title: 'Personal Details',
    fields: ['first_name', 'last_name', 'nickname', 'date_of_birth']
  },
  {
    id: 'professional',
    title: 'Professional Identity',
    fields: ['email', 'profession', 'specialty', 'setting']
  },
  {
    id: 'credentials',
    title: 'Professional Credentials & Credit Claiming (Optional)',
    description: 'Add your NPI or NABP ID to automate CME/CPE credit submissions.',
    collapsible: true,
    fields: ['npi_number', 'nabp_id'],
    savedBadges: [
      { field: 'npi_number', label: 'NPI on file' },
      { field: 'nabp_id', label: 'NABP ID on file' }
    ],
    hints: [
      {
        whenFilled: 'nabp_id',
        whenBlank: 'date_of_birth',
        message: 'Add your date of birth in Personal Details so your NABP ID can be used for automated CPE reporting.'
      }
    ]
  },
  {
    id: 'contact',
    title: 'Contact & Organization',
    fields: ['zip', 'company', 'phone']
  }
];

const PRISM_SECTIONS = [
  {
    id: 'prism-profile',
    title: 'Your Professional Details',
    description: 'Keep these details current so we can tailor your education and process your credit.',
    fields: ['email', 'profession', 'specialty', 'setting', 'zip']
  }
];

const SECTIONS_BY_MODE = {
  [PROFILE_MODES.PRIME]: PRIME_SECTIONS,
  [PROFILE_MODES.PRISM]: PRISM_SECTIONS
};

export function getProfileSchema(mode = PROFILE_MODES.PRIME) {
  const sections = (SECTIONS_BY_MODE[mode] ?? PRIME_SECTIONS).map(section => ({
    ...section,
    fields: section.fields.map(key => ({
      key,
      ...PROFILE_FIELDS[key],
      required: Boolean(PROFILE_FIELDS[key].rules?.required)
    }))
  }));
  const fields = sections.flatMap(section => section.fields);

  return {
    mode,
    sections,
    fields,
    fieldKeys: fields.map(field => field.key)
  };
}
