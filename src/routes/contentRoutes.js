import express from 'express';
const router = express.Router();
import * as contentController from '../controllers/contentController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';
import upload from '../utils/upload.js';

// Teacher routes
router.post('/upload', protect, restrictTo('teacher'), upload.single('file'), contentController.uploadContent);
router.get('/my-content', protect, restrictTo('teacher'), contentController.getTeacherContent);

// Principal routes
router.get('/pending', protect, restrictTo('principal'), contentController.getPendingContent);
router.patch('/:id/status', protect, restrictTo('principal'), contentController.approveRejectContent);

export default router;
