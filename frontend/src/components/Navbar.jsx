export default function Navbar({ page, navigate }) {
  const links = [['dashboard', 'Overview'], ['complaints', 'Complaints'], ['submit', 'New complaint']];
  return <header className="topbar"><a className="brand" href="#dashboard" onClick={(e) => { e.preventDefault(); navigate('dashboard'); }}><span className="brand-icon">C</span><span>Campus<span className="brand-light">Care</span><small>FACILITY SUPPORT</small></span></a><nav>{links.map(([id, label]) => <button key={id} className={page === id ? 'nav-link active' : 'nav-link'} onClick={() => navigate(id)}>{label}</button>)}</nav><div className="top-note"><span className="live-dot"/> Support desk <b>●</b></div></header>;
}
