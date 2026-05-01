import './resizeObserverPatch';
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// Fallback: CRA dev overlay may still see the error in some browsers / timings.
window.addEventListener(
  'error',
  (event) => {
    if (/ResizeObserver loop/i.test(event.message)) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  },
  true,
);

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
