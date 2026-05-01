import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import QuestionnaireForm from './components/QuestionnaireForm';
import QuestionnaireList from './components/QuestionnaireList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

type TabKey = 'form' | 'list';

const App: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('form');
  const [listRefreshToken, setListRefreshToken] = useState(0);

  const handleSubmitted = () => {
    setListRefreshToken((n) => n + 1);
  };

  return (
    <div className="App">
      <ToastContainer position="top-right" />
      <div className="container py-4">
        <header className="mb-4">
          <h1 className="h3 mb-2">Team intake</h1>
          <p className="text-muted mb-3">
            NestJS validates and stores submissions in MySQL; use the tabs below
            to submit or review entries.
          </p>

          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${tab === 'form' ? 'active' : ''}`}
                onClick={() => setTab('form')}
              >
                New submission
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${tab === 'list' ? 'active' : ''}`}
                onClick={() => setTab('list')}
              >
                All submissions
              </button>
            </li>
          </ul>
        </header>

        {tab === 'form' && (
          <QuestionnaireForm onSubmitted={handleSubmitted} />
        )}
        {tab === 'list' && (
          <QuestionnaireList refreshToken={listRefreshToken} />
        )}
      </div>
    </div>
  );
};

export default App;
