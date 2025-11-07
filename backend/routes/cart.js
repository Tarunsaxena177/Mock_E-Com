import express from 'express';
import CartItem from '../models/CartItem.js';

const router = express.Router();
const MOCK_USER = 'mock-user';

// Add to cart / increase qty
router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

    let existing = await CartItem.findOne({ product: productId, userId: MOCK_USER });

    if (existing) {
      existing.qty = existing.qty + Number(qty);
      await existing.save();
      return res.json({ item: existing });
    }

    const item = await CartItem.create({ product: productId, qty, userId: MOCK_USER });
    res.json({ item });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Remove item
router.delete('/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Update qty
router.patch('/:id', async (req, res) => {
  try {
    const { qty } = req.body;
    if (qty < 1) return res.status(400).json({ error: 'qty must be >=1' });

    const updated = await CartItem.findByIdAndUpdate(req.params.id, { qty }, { new: true });
    res.json({ item: updated });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Fetch full cart → ✅ image & description included now
router.get('/', async (req, res) => {
  try {
    const items = await CartItem.find({ userId: MOCK_USER }).populate('product');

    const cart = items.map(i => ({
      id: i._id,
      product: {
        id: i.product._id,
        name: i.product.name,
        price: i.product.price,
        description: i.product.description,
        image: i.product.image
      },
      qty: i.qty,
      lineTotal: i.qty * i.product.price
    }));

    const total = cart.reduce((sum, item) => sum + item.lineTotal, 0);

    res.json({ cart, total });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
