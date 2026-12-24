import Complaint from '../models/Complaint.js';
export async function getDashboard(_req, res) {
  const [total,pending,inProgress,resolved] = await Promise.all([Complaint.countDocuments(),Complaint.countDocuments({status:'Pending'}),Complaint.countDocuments({status:'In Progress'}),Complaint.countDocuments({status:'Resolved'})]);
  return res.json({ total,pending,inProgress,resolved,counts:{total,pending,inProgress,resolved} });
}
