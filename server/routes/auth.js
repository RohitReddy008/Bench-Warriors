import express from 'express';
import { body, validationResult } from 'express-validator';
import { Op } from 'sequelize';
import { User } from '../models/index.js';
import { generateToken } from '../middleware/auth.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').matches(/^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}@newhorizonindia\.edu$/i).withMessage('Invalid NHCE email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('usn').matches(/^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}$/i).withMessage('Invalid USN format'),
    body('department').isIn(['AIML', 'AS', 'CSE', 'CDS', 'CE', 'EC', 'EE', 'IS', 'ISE', 'ME', 'MBA', 'MCA']).withMessage('Invalid department'),
    body('year').isInt({ min: 1, max: 4 }).withMessage('Year must be between 1 and 4')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, password, usn, department, year } = req.body;

      const existingUser = await User.findOne({ 
        where: { 
          [Op.or]: [{ email }, { usn: usn.toUpperCase() }] 
        } 
      });

      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email or USN' });
      }

      const user = await User.create({
        name,
        email,
        password,
        usn: usn.toUpperCase(),
        department,
        year
      });

      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        usn: user.usn,
        department: user.department,
        year: user.year,
        verified: user.verified,
        reputation: user.reputation,
        badges: user.badges,
        token: generateToken(user.id)
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);

router.post(
  '/login',
  [
    body('identifier').notEmpty().withMessage('Email or USN is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { identifier, password } = req.body;

      // Check if identifier is USN or email
      const isUSN = /^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}$/i.test(identifier);
      
      const user = await User.findOne({ 
        where: isUSN ? { usn: identifier.toUpperCase() } : { email: identifier }
      });
      
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        usn: user.usn,
        department: user.department,
        year: user.year,
        verified: user.verified,
        reputation: user.reputation,
        badges: user.badges,
        token: generateToken(user.id)
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);

export default router;
