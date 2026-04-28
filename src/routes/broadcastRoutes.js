import express from 'express';
const router = express.Router();
import * as broadcastController from '../controllers/broadcastController.js';

// Public endpoint for students
router.get('/live/:teacherId', broadcastController.getLiveContent);

export default router;
