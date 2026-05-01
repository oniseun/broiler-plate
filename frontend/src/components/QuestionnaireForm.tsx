import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from '../api/api';
import { toast } from 'react-toastify';
import { QUESTIONNAIRE_OPTIONS } from '../constants/questionnaireOptions';

export interface QuestionnaireFormValues {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  employmentType: string;
  department: string;
  seniority: string;
  workArrangement: string;
  preferredContact: string;
  availabilityDate: string;
  newsletter: boolean;
  notes: string;
}

const defaultValues: QuestionnaireFormValues = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  employmentType: '',
  department: '',
  seniority: '',
  workArrangement: '',
  preferredContact: '',
  availabilityDate: '',
  newsletter: false,
  notes: '',
};

interface QuestionnaireFormProps {
  /** Called after a successful POST so the list tab can refresh. */
  onSubmitted?: () => void;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({ onSubmitted }) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuestionnaireFormValues>({
    defaultValues,
    mode: 'onBlur',
  });

  const onSubmit = async (data: QuestionnaireFormValues) => {
    setLoading(true);
    try {
      const payload = {
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        phone: data.phone.trim() || undefined,
        country: data.country,
        employmentType: data.employmentType,
        department: data.department,
        seniority: data.seniority,
        workArrangement: data.workArrangement,
        preferredContact: data.preferredContact,
        availabilityDate: data.availabilityDate,
        newsletter: Boolean(data.newsletter),
        notes: data.notes.trim() || undefined,
      };

      await axios.post('/questionnaires', payload);
      toast.success('Submitted — thanks!');
      reset(defaultValues);
      onSubmitted?.();
    } catch {
      toast.error('Could not submit. Fix any fields highlighted by the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-10">
        <p className="text-muted mb-3">
          All field types post to <code>POST /questionnaires</code>; the server validates with
          class-validator.
        </p>

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="card shadow-sm"
            noValidate
          >
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="fullName" className="form-label">
                    Full name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                    {...register('fullName', { required: 'Required' })}
                  />
                  {errors.fullName && (
                    <div className="invalid-feedback">{errors.fullName.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    {...register('email', { required: 'Required' })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="phone" className="form-label">
                    Phone <span className="text-muted fw-normal">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className="form-control"
                    {...register('phone')}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="country" className="form-label">
                    Country
                  </label>
                  <select
                    id="country"
                    className={`form-select ${errors.country ? 'is-invalid' : ''}`}
                    {...register('country', { required: 'Choose one' })}
                  >
                    <option value="">Select…</option>
                    {QUESTIONNAIRE_OPTIONS.countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.country && (
                    <div className="invalid-feedback">{errors.country.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="employmentType" className="form-label">
                    Employment type
                  </label>
                  <select
                    id="employmentType"
                    className={`form-select ${errors.employmentType ? 'is-invalid' : ''}`}
                    {...register('employmentType', { required: 'Choose one' })}
                  >
                    <option value="">Select…</option>
                    {QUESTIONNAIRE_OPTIONS.employmentTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.employmentType && (
                    <div className="invalid-feedback">
                      {errors.employmentType.message}
                    </div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="department" className="form-label">
                    Department
                  </label>
                  <select
                    id="department"
                    className={`form-select ${errors.department ? 'is-invalid' : ''}`}
                    {...register('department', { required: 'Choose one' })}
                  >
                    <option value="">Select…</option>
                    {QUESTIONNAIRE_OPTIONS.departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <div className="invalid-feedback">{errors.department.message}</div>
                  )}
                </div>

                <div className="col-12">
                  <span className="form-label d-block">Seniority</span>
                  <div className="d-flex flex-wrap gap-3">
                    {QUESTIONNAIRE_OPTIONS.seniorityLevels.map(({ value, label }) => (
                      <div key={value} className="form-check">
                        <input
                          id={`seniority-${value}`}
                          type="radio"
                          className="form-check-input"
                          value={value}
                          {...register('seniority', { required: 'Pick one' })}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`seniority-${value}`}
                        >
                          {label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.seniority && (
                    <div className="text-danger small mt-1">{errors.seniority.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="workArrangement" className="form-label">
                    Work arrangement
                  </label>
                  <select
                    id="workArrangement"
                    className={`form-select ${errors.workArrangement ? 'is-invalid' : ''}`}
                    {...register('workArrangement', { required: 'Choose one' })}
                  >
                    <option value="">Select…</option>
                    {QUESTIONNAIRE_OPTIONS.workArrangements.map(({ value, label }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {errors.workArrangement && (
                    <div className="invalid-feedback">
                      {errors.workArrangement.message}
                    </div>
                  )}
                </div>

                <div className="col-md-6">
                  <span className="form-label d-block">Preferred contact</span>
                  <div className="d-flex flex-wrap gap-3">
                    {QUESTIONNAIRE_OPTIONS.contactMethods.map(({ value, label }) => (
                      <div key={value} className="form-check">
                        <input
                          id={`contact-${value}`}
                          type="radio"
                          className="form-check-input"
                          value={value}
                          {...register('preferredContact', { required: 'Pick one' })}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`contact-${value}`}
                        >
                          {label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.preferredContact && (
                    <div className="text-danger small mt-1">
                      {errors.preferredContact.message}
                    </div>
                  )}
                </div>

                <div className="col-md-6">
                  <label htmlFor="availabilityDate" className="form-label">
                    Availability date
                  </label>
                  <input
                    id="availabilityDate"
                    type="date"
                    className={`form-control ${errors.availabilityDate ? 'is-invalid' : ''}`}
                    {...register('availabilityDate', { required: 'Pick a date' })}
                  />
                  {errors.availabilityDate && (
                    <div className="invalid-feedback">
                      {errors.availabilityDate.message}
                    </div>
                  )}
                </div>

                <div className="col-12">
                  <div className="form-check">
                    <input
                      id="newsletter"
                      type="checkbox"
                      className="form-check-input"
                      {...register('newsletter')}
                    />
                    <label className="form-check-label" htmlFor="newsletter">
                      Send me occasional product updates
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="notes" className="form-label">
                    Notes <span className="text-muted fw-normal">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    className="form-control"
                    placeholder="Anything else we should know?"
                    {...register('notes')}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary mt-4"
                disabled={loading}
              >
                {loading ? 'Submitting…' : 'Submit'}
              </button>
            </div>
          </form>
      </div>
    </div>
  );
};

export default QuestionnaireForm;
