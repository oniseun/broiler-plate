/**
 * Keep labels in sync with `backend/src/questionnaire/dto/create-questionnaire.dto.ts`
 * (`QUESTIONNAIRE_OPTIONS`).
 */
export const QUESTIONNAIRE_OPTIONS = {
  countries: [
    'United States',
    'United Kingdom',
    'Canada',
    'Germany',
    'France',
    'Other',
  ],
  employmentTypes: ['full-time', 'part-time', 'contract', 'internship'],
  departments: ['Engineering', 'Design', 'Product', 'Operations', 'People'],
  seniorityLevels: [
    { value: 'junior', label: 'Junior' },
    { value: 'mid', label: 'Mid-level' },
    { value: 'senior', label: 'Senior' },
  ],
  workArrangements: [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'On-site' },
  ],
  contactMethods: [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
    { value: 'slack', label: 'Slack' },
  ],
} as const;
