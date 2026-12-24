import { useState } from 'react';
const categories = ['Classroom', 'Laboratory', 'Library', 'Washroom', 'Electricity', 'Internet', 'Other'];
export default function ComplaintForm({ onSubmit, onCancel, initial = {} }) {
  const [form, setForm] = useState({ studentName: '', rollNumber: '', email: '', category: '', location: '', description: '', ...initial });
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) { e.preventDefault(); setBusy(true); try { await onSubmit(form); } finally { setBusy(false); } }
  return <form className="form-grid" onSubmit={submit}>
    <label>Student name<input name="studentName" value={form.studentName} onChange={change} required maxLength="80" placeholder="Your full name" /></label>
    <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required maxLength="30" placeholder="e.g. CSE-2026-041" /></label>
    <label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@college.edu" /></label>
    <label>Facility category<select name="category" value={form.category} onChange={change} required><option value="">Select a category</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label>
    <label className="full">Campus location<input name="location" value={form.location} onChange={change} required maxLength="120" placeholder="Building, floor, and room" /></label>
    <label className="full">What needs attention?<textarea name="description" value={form.description} onChange={change} required minLength="10" maxLength="2000" rows="5" placeholder="Describe the issue and any details that can help us resolve it…" /></label>
    <div className="form-actions full"><span>New complaints start with <b>Pending</b> status.</span><div>{onCancel && <button type="button" className="button secondary" onClick={onCancel}>Cancel</button>}<button className="button primary" disabled={busy}>{busy ? 'Submitting…' : 'Submit complaint'} <span>→</span></button></div></div>
  </form>;
}
