import express from 'express';
import {
  sendMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage
} from '../controllers/contactController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/', protect, adminOnly, getMessages);
router.put('/:id', protect, adminOnly, updateMessageStatus);
router.delete('/:id', protect, adminOnly, deleteMessage);

export default router;