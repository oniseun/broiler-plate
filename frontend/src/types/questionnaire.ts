/** Matches `QuestionnaireListDto` from the API. */
export interface QuestionnaireSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  country: string;
  employmentType: string;
  department: string;
  seniority: string;
  workArrangement: string;
  preferredContact: string;
  availabilityDate: string;
  newsletter: boolean;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}
