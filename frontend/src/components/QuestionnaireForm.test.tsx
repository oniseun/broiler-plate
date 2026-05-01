import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import QuestionnaireForm from './QuestionnaireForm';
import axios from '../api/api';

jest.mock('../api/api');

const mockAxios = axios as jest.Mocked<typeof axios>;

describe('QuestionnaireForm', () => {
  it('submits a complete payload', async () => {
    mockAxios.post.mockResolvedValueOnce({ data: {} });

    const { getByLabelText, getByRole } = render(<QuestionnaireForm />);

    fireEvent.change(getByLabelText(/full name/i), {
      target: { value: 'Alex Rivera' },
    });
    fireEvent.change(getByLabelText(/work email/i), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(getByLabelText(/country/i), {
      target: { value: 'Canada' },
    });
    fireEvent.change(getByLabelText(/employment type/i), {
      target: { value: 'full-time' },
    });
    fireEvent.change(getByLabelText(/^department$/i), {
      target: { value: 'Engineering' },
    });
    fireEvent.click(getByLabelText(/^mid-level$/i));
    fireEvent.change(getByLabelText(/work arrangement/i), {
      target: { value: 'remote' },
    });
    fireEvent.click(getByRole('radio', { name: /^email$/i }));
    fireEvent.change(getByLabelText(/availability date/i), {
      target: { value: '2026-06-15' },
    });

    fireEvent.click(getByRole('button', { name: /submit/i }));

    await waitFor(() => {
      expect(mockAxios.post).toHaveBeenCalledWith(
        '/questionnaires',
        expect.objectContaining({
          fullName: 'Alex Rivera',
          email: 'alex@example.com',
          country: 'Canada',
          seniority: 'mid',
          newsletter: false,
        }),
      );
    });
  });
});
