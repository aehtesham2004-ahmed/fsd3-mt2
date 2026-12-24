import { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboard.service.js';
import StatusBadge from '../components/StatusBadge.jsx';
const cards = [['total', 'Total complaints', '◫', 'ink'], ['pending', 'Pending review', '◷', 'amber'], ['inProgress', 'In progress', '↗', 'blue'], ['resolved', 'Resolved', '✓', 'green']];
export default function Dashboard({ navigate }) {
  const [data, setData] = useState(null); const [error, setError] = useState('');
  useEffect(() => { getDashboard().then(setData).catch((e) => setError(e.message)); }, []);
  return <><div className="welcome"><div><p className="eyebrow">CAMPUS FACILITIES</p><h1>Good day. <span>Let’s keep campus running.</span></h1><p className="subhead">Track facility issues and keep your campus in great shape.</p></div><button className="button primary" onClick={() => navigate('submit')}>＋ Report an issue</button></div>
    {error && <div className="notice">{error}. Start the API and connect MongoDB to load live data.</div>}
    <div className="stats">{cards.map(([key, label, icon, tone]) => <div className="stat-card" key={key}><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{data ? data[key] ?? data.counts?.[key] ?? 0 : '—'}</div><div className="stat-caption">Live from your campus</div></div>)}</div>
    <div className="section-head"><div><p className="eyebrow">HOW IT’S GOING</p><h2>Complaint status</h2></div><button className="text-button" onClick={() => navigate('complaints')}>View all complaints <span>→</span></button></div>
    <div className="status-panel">{[['Pending', data?.pending ?? data?.counts?.pending ?? 0, 'pending'], ['In Progress', data?.inProgress ?? data?.counts?.inProgress ?? 0, 'progress'], ['Resolved', data?.resolved ?? data?.counts?.resolved ?? 0, 'resolved']].map(([label, n, type]) => <div className="status-row" key={label}><div className="status-row-top"><StatusBadge status={label}/><b>{n}</b></div><div className="bar"><span className={type} style={{ width: `${data?.total ? Math.max(3, n / data.total * 100) : 0}%` }}/></div></div>)}</div>
    <div className="tip"><span>✳</span><div><b>Every report makes a difference.</b><p>Share clear details and a precise location to help the facilities team resolve issues faster.</p></div></div>
  </>;
}
