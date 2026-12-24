import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [status, setStatus] = React.useState('Checking API…');

  React.useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable');
        return response.json();
      })
      .then((data) => setStatus(data.status === 'ok' ? 'Connected' : 'Unexpected response'))
      .catch(() => setStatus('Could not connect'));
  }, []);

  return (
    <main className="page">
      <section className="card">
        <div className="mark" aria-hidden="true">F</div>
        <p className="eyebrow">YOUR FULL STACK STARTER</p>
        <h1>Build something<br /><span>worth sharing.</span></h1>
        <p className="intro">Your frontend and backend are ready. This is the starting point for your next project.</p>
        <div className="connection"><span className={status === 'Connected' ? 'dot online' : 'dot'} /> API status <strong>{status}</strong></div>
        <footer>React · Vite · Express</footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
