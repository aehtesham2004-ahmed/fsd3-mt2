import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SubmitComplaint from './pages/SubmitComplaint.jsx';
import Complaints from './pages/Complaints.jsx';
import ComplaintDetails from './pages/ComplaintDetails.jsx';
import { complaintsApi } from './services/complaint.service.js';

export default function App() {
  const [page, setPage] = useState('dashboard'); const [selected, setSelected] = useState(''); const [refresh, setRefresh] = useState(0); const [toast, setToast] = useState('');
  function notify(message) { setToast(message); window.setTimeout(() => setToast(''), 3200); }
  function open(id) { setSelected(id); setPage('details'); }
  async function submit(data) { await complaintsApi.create(data); setRefresh((x) => x + 1); notify('Your complaint was submitted'); setPage('complaints'); }
  return <div className="app-shell">
    <Navbar page={page} navigate={setPage}/>
    <main className="content">
      {page === 'dashboard' && <Dashboard navigate={setPage} />}
      {page === 'submit' && <SubmitComplaint onSubmit={submit} navigate={setPage} />}
      {page === 'complaints' && <Complaints api={complaintsApi} onOpen={open} refresh={refresh} notify={notify} />}
      {page === 'details' && <ComplaintDetails id={selected} api={complaintsApi} navigate={setPage} notify={notify} refresh={refresh} />}
    </main>
    <footer className="site-footer"><span>CampusCare | Campus Facility Support</span><span className="student-id">Student: <b>[Your Name]</b> | Roll No: <b>[Your Roll Number]</b></span></footer>
    {toast && <div className="toast">{toast}</div>}
  </div>;
}
