import mongoose from 'mongoose';
import Complaint from '../models/Complaint.js';
export async function createComplaint(req, res) {
  try { const complaint = await Complaint.create(req.body); return res.status(201).json({ message: 'Complaint submitted', complaint }); }
  catch (error) { return res.status(400).json({ message: 'Please check the complaint fields', errors: error.errors ? Object.fromEntries(Object.entries(error.errors).map(([k,v])=>[k,v.message])) : undefined }); }
}
export async function getComplaints(req, res) {
  const filter = {};
  if (req.query.rollNumber) filter.rollNumber = { $regex: String(req.query.rollNumber).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.status) filter.status = req.query.status;
  const complaints = await Complaint.find(filter).sort({ createdAt: -1 }).limit(500);
  return res.json({ complaints, total: complaints.length });
}
export async function getComplaint(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid complaint ID' });
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
  return res.json({ complaint });
}
export async function updateComplaint(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid complaint ID' });
  const allowed = ['studentName','rollNumber','email','category','location','description','status'];
  const updates = Object.fromEntries(Object.entries(req.body || {}).filter(([key]) => allowed.includes(key)));
  if (!Object.keys(updates).length) return res.status(400).json({ message: 'Provide at least one valid field to update' });
  try {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    return res.json({ message: 'Complaint updated', complaint });
  } catch (error) { return res.status(400).json({ message: 'Please check the update fields', errors: error.errors ? Object.fromEntries(Object.entries(error.errors).map(([k,v])=>[k,v.message])) : undefined }); }
}
export async function deleteComplaint(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid complaint ID' });
  const complaint = await Complaint.findByIdAndDelete(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
  return res.json({ message: 'Complaint deleted' });
}
