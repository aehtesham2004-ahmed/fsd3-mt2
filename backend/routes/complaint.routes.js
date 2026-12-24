import { Router } from 'express';
import { createComplaint,getComplaints,getComplaint,updateComplaint,deleteComplaint } from '../controllers/complaint.controller.js';
const router=Router();
router.route('/').get(getComplaints).post(createComplaint);
router.route('/:id').get(getComplaint).put(updateComplaint).delete(deleteComplaint);
export default router;
