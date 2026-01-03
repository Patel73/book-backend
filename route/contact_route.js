import express from 'express';
import { contactUs } from '../controller/contact_controller.js';
const router = express.Router();

router.post('/contact', contactUs);

export default router;