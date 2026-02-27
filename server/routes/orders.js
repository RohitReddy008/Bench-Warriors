import express from 'express';
import { body, validationResult } from 'express-validator';
import { Order, Product, User } from '../models/index.js';
import { protect } from '../middleware/auth.js';
import { Op } from 'sequelize';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: {
        [Op.or]: [
          { buyerId: req.user.id },
          { sellerId: req.user.id }
        ]
      },
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'buyer', attributes: ['id', 'name', 'usn', 'email'] },
        { model: User, as: 'seller', attributes: ['id', 'name', 'usn', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.post(
  '/',
  protect,
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('meetingLocation').notEmpty().withMessage('Meeting location is required'),
    body('meetingTime').isISO8601().withMessage('Valid meeting time is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { productId, meetingLocation, meetingTime } = req.body;

      const product = await Product.findByPk(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (product.status !== 'available') {
        return res.status(400).json({ message: 'Product is not available' });
      }

      if (product.sellerId === req.user.id) {
        return res.status(400).json({ message: 'Cannot buy your own product' });
      }

      const order = await Order.create({
        productId,
        buyerId: req.user.id,
        sellerId: product.sellerId,
        amount: product.price,
        meetingLocation,
        meetingTime
      });

      await product.update({ status: 'reserved' });

      const populatedOrder = await Order.findByPk(order.id, {
        include: [
          { model: Product, as: 'product' },
          { model: User, as: 'buyer', attributes: ['id', 'name', 'usn', 'email'] },
          { model: User, as: 'seller', attributes: ['id', 'name', 'usn', 'email'] }
        ]
      });

      res.status(201).json(populatedOrder);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  }
);

router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: Product, as: 'product' }]
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const isBuyer = order.buyerId === req.user.id;
    const isSeller = order.sellerId === req.user.id;

    if (!isBuyer && !isSeller) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await order.update({ status });

    if (status === 'completed') {
      await order.update({ escrowStatus: 'released' });
      await order.product.update({ status: 'sold' });
    } else if (status === 'cancelled') {
      await order.update({ escrowStatus: 'refunded' });
      await order.product.update({ status: 'available' });
    }

    const updatedOrder = await Order.findByPk(order.id, {
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'buyer', attributes: ['id', 'name', 'usn', 'email'] },
        { model: User, as: 'seller', attributes: ['id', 'name', 'usn', 'email'] }
      ]
    });

    res.json(updatedOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

router.post('/:id/review', protect, async (req, res) => {
  try {
    const { rating, review } = req.body;
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.buyerId !== req.user.id) {
      return res.status(403).json({ message: 'Only buyer can leave a review' });
    }

    if (order.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed orders' });
    }

    await order.update({ rating, review });
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
