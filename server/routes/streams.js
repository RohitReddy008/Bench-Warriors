import express from 'express';
import { body, validationResult } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import Stream from '../models/Stream.js';
import { User } from '../models/index.js';

const router = express.Router();

// Get all streams
router.get('/', async (req, res) => {
  try {
    const streams = await Stream.findAll({
      where: { 
        status: ['live', 'scheduled']
      },
      include: [{
        model: User,
        attributes: ['id', 'name', 'department', 'year']
      }],
      order: [
        ['status', 'DESC'], // live streams first
        ['createdAt', 'DESC']
      ]
    });
    
    res.json(streams);
  } catch (error) {
    console.error('Error fetching streams:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new stream
router.post(
  '/',
  authenticate,
  [
    body('title').notEmpty().withMessage('Stream title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, description, category, scheduledFor } = req.body;
      
      const stream = await Stream.create({
        userId: req.user.id,
        title,
        description,
        category,
        scheduledFor: scheduledFor || null,
        status: scheduledFor ? 'scheduled' : 'live',
        startedAt: scheduledFor ? null : new Date(),
        viewers: 0
      });

      const streamWithUser = await Stream.findByPk(stream.id, {
        include: [{
          model: User,
          attributes: ['id', 'name', 'department', 'year']
        }]
      });

      res.status(201).json(streamWithUser);
    } catch (error) {
      console.error('Error creating stream:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get user's streams
router.get('/my-streams', authenticate, async (req, res) => {
  try {
    const streams = await Stream.findAll({
      where: { userId: req.user.id },
      include: [{
        model: User,
        attributes: ['id', 'name', 'department', 'year']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(streams);
  } catch (error) {
    console.error('Error fetching user streams:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// End stream
router.patch('/:id/end', authenticate, async (req, res) => {
  try {
    const stream = await Stream.findByPk(req.params.id);
    
    if (!stream) {
      return res.status(404).json({ message: 'Stream not found' });
    }
    
    if (stream.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    stream.status = 'ended';
    stream.endedAt = new Date();
    await stream.save();
    
    res.json(stream);
  } catch (error) {
    console.error('Error ending stream:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete stream
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const stream = await Stream.findByPk(req.params.id);
    
    if (!stream) {
      return res.status(404).json({ message: 'Stream not found' });
    }
    
    if (stream.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    await stream.destroy();
    res.json({ message: 'Stream deleted successfully' });
  } catch (error) {
    console.error('Error deleting stream:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
