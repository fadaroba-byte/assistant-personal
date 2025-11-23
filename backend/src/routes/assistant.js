import express from 'express';
import { handleMessage } from '../controllers/assistantController.js';
const router = express.Router();
router.post('/', handleMessage);
export default router;
