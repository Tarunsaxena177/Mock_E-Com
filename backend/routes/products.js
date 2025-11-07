import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    // ✅ If user selects FakeStore source
    if (req.query.source === 'fakestore') {
      const resp = await fetch('https://fakestoreapi.com/products?limit=8');
      const data = await resp.json();

      const mapped = data.map(p => ({
        // keep FakeStore id separate
        fakeStoreId: p.id,
        name: p.title,
        price: Number(p.price),
        description: p.description,
        image: p.image
      }));

      return res.json({ products: mapped });
    }

    // ✅ Local MongoDB products (real _id)
    const products = await Product.find(); 
    res.json({ products });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
