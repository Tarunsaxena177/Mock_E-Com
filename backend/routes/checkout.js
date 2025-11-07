import express from 'express';
import Receipt from '../models/Receipt.js';
import CartItem from '../models/CartItem.js';

const router = express.Router();
const MOCK_USER = 'mock-user';

router.post('/', async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    if (!cartItems || !Array.isArray(cartItems)) return res.status(400).json({ error: 'cartItems required' });
    const total = cartItems.reduce((s, it) => s + it.qty * it.product.price, 0);
    const receipt = await Receipt.create({ userId: MOCK_USER, items: cartItems, total, name, email });
    await CartItem.deleteMany({ userId: MOCK_USER });
    res.json({ success: true, receipt: { id: receipt._id, total: receipt.total, createdAt: receipt.createdAt, name, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
