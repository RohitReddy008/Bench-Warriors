import express from 'express';
import { body, validationResult } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import SkillExchange from '../models/SkillExchange.js';
import { User } from '../models/index.js';

const router = express.Router();

// Get all skill exchanges
router.get('/', async (req, res) => {
  try {
    const exchanges = await SkillExchange.findAll({
      where: { status: 'active' },
      include: [{
        model: User,
        attributes: ['id', 'name', 'department', 'year']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(exchanges);
  } catch (error) {
    console.error('Error fetching skill exchanges:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new skill exchange
router.post(
  '/',
  authenticate,
  [
    body('offerSkill').notEmpty().withMessage('Offer skill is required'),
    body('wantSkill').notEmpty().withMessage('Want skill is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { offerSkill, wantSkill, description } = req.body;
      
      const exchange = await SkillExchange.create({
        userId: req.user.id,
        offerSkill,
        wantSkill,
        description: description || null,
        status: 'active'
      });

      const exchangeWithUser = await SkillExchange.findByPk(exchange.id, {
        include: [{
          model: User,
          attributes: ['id', 'name', 'department', 'year']
        }]
      });

      res.status(201).json(exchangeWithUser);
    } catch (error) {
      console.error('Error creating skill exchange:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get user's skill exchanges
router.get('/my-exchanges', authenticate, async (req, res) => {
  try {
    const exchanges = await SkillExchange.findAll({
      where: { userId: req.user.id },
      include: [{
        model: User,
        attributes: ['id', 'name', 'department', 'year']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(exchanges);
  } catch (error) {
    console.error('Error fetching user exchanges:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete skill exchange
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const exchange = await SkillExchange.findByPk(req.params.id);
    
    if (!exchange) {
      return res.status(404).json({ message: 'Exchange not found' });
    }
    
    if (exchange.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    await exchange.destroy();
    res.json({ message: 'Exchange deleted successfully' });
  } catch (error) {
    console.error('Error deleting exchange:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
