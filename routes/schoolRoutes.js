import express from 'express';
import schoolController from '../controllers/schoolController.js';

const router = express.Router();

// POST /addSchool - Add a new school
router.post('/addSchool', schoolController.addSchool);

// GET /listSchools - List schools sorted by proximity
router.get('/listSchools', schoolController.listSchools);

export default router;
