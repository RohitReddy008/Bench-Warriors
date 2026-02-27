import express from 'express';
import { body, validationResult } from 'express-validator';
import { Op } from 'sequelize';
import { Product, User } from '../models/index.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, search, status } = req.query;
    let where = {};

    if (category) where.category = category;
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    const products = await Product.findAll({
      where,
      include: [{
        model: User,
        as: 'seller',
        attributes: ['id', 'name', 'usn', 'department', 'reputation', 'badges']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{
        model: User,
        as: 'seller',
        attributes: ['id', 'name', 'usn', 'department', 'reputation', 'badges', 'avatar']
      }]
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.post(
  '/',
  protect,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').notEmpty().withMessage('Category is required'),
    body('location').notEmpty().withMessage('Location is required'),
    body('coordinates.lat').isFloat().withMessage('Latitude is required'),
    body('coordinates.lng').isFloat().withMessage('Longitude is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { coordinates, ...productData } = req.body;
      
      const product = await Product.create({
        ...productData,
        latitude: coordinates.lat,
        longitude: coordinates.lng,
        sellerId: req.user.id
      });

      const populatedProduct = await Product.findByPk(product.id, {
        include: [{
          model: User,
          as: 'seller',
          attributes: ['id', 'name', 'usn', 'department', 'reputation', 'badges']
        }]
      });

      res.status(201).json(populatedProduct);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);

router.put('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.sellerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    const { coordinates, ...updateData } = req.body;
    if (coordinates) {
      updateData.latitude = coordinates.lat;
      updateData.longitude = coordinates.lng;
    }

    await product.update(updateData);

    const updatedProduct = await Product.findByPk(product.id, {
      include: [{
        model: User,
        as: 'seller',
        attributes: ['id', 'name', 'usn', 'department', 'reputation', 'badges']
      }]
    });

    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.sellerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    await product.destroy();
    res.json({ message: 'Product removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.post('/:id/like', protect, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let likes = product.likes || [];
    const alreadyLiked = likes.includes(req.user.id);

    if (alreadyLiked) {
      likes = likes.filter(id => id !== req.user.id);
    } else {
      likes.push(req.user.id);
    }

    await product.update({ likes });
    res.json({ likes: likes.length, liked: !alreadyLiked });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
