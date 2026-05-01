import React, { useCallback, useEffect, useState } from 'react';
import axios from '../api/api';
import type { QuestionnaireSubmission } from '../types/questionnaire';

interface QuestionnaireListProps {
  /** Increment after a new submission so this tab refetches when opened or visible. */
  refreshToken: number;
}

function formatWhen(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

const QuestionnaireList: React.FC<QuestionnaireListProps> = ({
  refreshToken,
}) => {
  const [rows, setRows] = useState<QuestionnaireSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get<QuestionnaireSubmission[]>(
        '/questionnaires',
      );
      setRows(Array.isArray(data) ? data : []);
    } catch {
      setError('Could not load submissions. Is the API running?');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshToken]);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <p className="text-muted mb-0 small">
            Data from <code className="user-select-all">GET /questionnaires</code>
          </p>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => load()}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading && rows.length === 0 && (
          <p className="text-muted mb-0">Loading…</p>
        )}

        {error && (
          <div className="alert alert-warning" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && rows.length === 0 && (
          <p className="text-muted mb-0">No submissions yet.</p>
        )}

        {rows.length > 0 && (
          <div className="table-responsive">
            <table className="table table-striped table-hover table-sm align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Country</th>
                  <th scope="col">Department</th>
                  <th scope="col">Seniority</th>
                  <th scope="col">Availability</th>
                  <th scope="col">Updates</th>
                  <th scope="col">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.fullName}</td>
                    <td>
                      <a href={`mailto:${r.email}`}>{r.email}</a>
                    </td>
                    <td>{r.country}</td>
                    <td>{r.department}</td>
                    <td>{r.seniority}</td>
                    <td>{r.availabilityDate}</td>
                    <td>{r.newsletter ? 'Yes' : 'No'}</td>
                    <td className="text-nowrap small">{formatWhen(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionnaireList;
