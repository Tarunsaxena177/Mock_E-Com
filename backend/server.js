import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';
import checkoutRoutes from './routes/checkout.js';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mock_ecom';

const _dirname = path.resolve();


app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());


// Serve local images folder (IMPORTANT)
app.use('/images', express.static('public/images'));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);

app.use(express.static(path.join(_dirname, '/frontend/build')));
app.get ('*', (_, res) => {
  res.sendFile(path.resolve(_dirname, "frontend", "build", "index.html"));
});

app.get('/', (req, res) => res.json({ message: 'Mock E-Com Backend (ESM) running' }));

try {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB (ESM)');
  // seed products if none
  const Product = (await import('./models/Product.js')).default;
  const count = await Product.countDocuments();
  if (count === 0) {
  await Product.insertMany([
  { name: "Red T-Shirt", price: 19.99, description: "Comfortable cotton t-shirt in bright red.", image: "/images/1.jpg" },
  { name: "Blue Jeans", price: 49.99, description: "Classic slim-fit denim jeans.", image: "/images/2.jpg" },
  { name: "Sneakers", price: 79.99, description: "Comfortable everyday sneakers.", image: "/images/3.jpg" },
  { name: "Baseball Cap", price: 14.99, description: "Adjustable cotton cap suitable for all.", image: "/images/4.jpg" },
  { name: "Sunglasses", price: 29.99, description: "UV-protected stylish sunglasses.", image: "/images/5.jpg" },
  { name: "Hoodie", price: 39.99, description: "Soft fleece-lined hoodie for casual wear.", image: "/images/6.jpg" },
  { name: "Black T-Shirt", price: 18.99, description: "Classic black tee with a soft finish.", image: "/images/7.jpg" },
  { name: "White T-Shirt", price: 17.99, description: "Everyday cotton white t-shirt.", image: "/images/8.jpg" },
  { name: "Running Shoes", price: 89.99, description: "Designed for speed and comfort.", image: "/images/9.jpg" },
  { name: "Leather Jacket", price: 149.99, description: "Stylish leather jacket for all seasons.", image: "/images/10.jpg" },
  { name: "Winter Jacket", price: 129.99, description: "Warm insulated jacket for cold weather.", image: "/images/11.jpg" },
  { name: "Formal Shirt", price: 34.99, description: "Slim-fit formal dress shirt.", image: "/images/12.jpg" },
  { name: "Cargo Pants", price: 44.99, description: "Utility cargo pants with extra pockets.", image: "/images/13.jpg" },
  { name: "Track Pants", price: 29.99, description: "Comfortable polyester track pants.", image: "/images/14.jpg" },
  { name: "Denim Jacket", price: 69.99, description: "Classic blue denim jacket.", image: "/images/15.jpg" },
  { name: "Backpack", price: 39.99, description: "Durable backpack for everyday use.", image: "/images/16.jpg" },
  { name: "Wallet", price: 19.99, description: "Compact leather wallet.", image: "/images/17.jpg" },
  { name: "Wristwatch", price: 99.99, description: "Modern wristwatch with a clean design.", image: "/images/18.jpg" },
  { name: "Bracelet", price: 9.99, description: "Minimal beaded fashion bracelet.", image: "/images/19.jpg" },
  { name: "Keychain", price: 4.99, description: "Metal keychain accessory.", image: "/images/20.jpg" },
  { name: "Laptop Bag", price: 49.99, description: "Protective bag for laptops.", image: "/images/21.jpg" },
  { name: "Water Bottle", price: 14.99, description: "Stainless steel insulated water bottle.", image: "/images/22.jpg" },
  { name: "Gym Gloves", price: 12.99, description: "Grip-enhancing workout gloves.", image: "/images/23.jpg" },
  { name: "Sports Bag", price: 34.99, description: "Spacious multipurpose sports bag.", image: "/images/24.jpg" },
  { name: "Flip Flops", price: 9.99, description: "Lightweight and comfortable flip flops.", image: "/images/25.jpg" },
  { name: "Sandals", price: 24.99, description: "Breathable everyday sandals.", image: "/images/26.jpg" },
  { name: "Hat", price: 19.99, description: "Wide-brim casual hat.", image: "/images/27.jpg" },
  { name: "Beanie", price: 14.99, description: "Soft knitted winter beanie.", image: "/images/28.jpg" },
  { name: "Scarf", price: 12.99, description: "Warm woolen scarf.", image: "/images/29.jpg" },
  { name: "Gloves", price: 18.99, description: "Wool gloves for cold weather.", image: "/images/30.jpg" },
  { name: "Socks (Pack of 5)", price: 14.99, description: "Cotton socks in assorted colors.", image: "/images/31.jpg" },
  { name: "Belt", price: 16.99, description: "Leather belt for jeans and trousers.", image: "/images/32.jpg" },
  { name: "Perfume", price: 59.99, description: "Refreshing long-lasting fragrance.", image: "/images/33.jpg" },
  { name: "Earphones", price: 24.99, description: "Noise-isolated wired earphones.", image: "/images/34.jpg" },
  { name: "Headphones", price: 79.99, description: "Wireless over-ear headphones.", image: "/images/35.jpg" },
  { name: "Mini Backpack", price: 29.99, description: "Compact fashionable backpack.", image: "/images/36.jpg" },
  { name: "Joggers", price: 34.99, description: "Comfort-fit jogger pants.", image: "/images/37.jpg" },
  { name: "Polo Shirt", price: 24.99, description: "Casual striped polo shirt.", image: "/images/38.jpg" },
  { name: "Tank Top", price: 12.99, description: "Lightweight gym tank top.", image: "/images/39.jpg" },
  { name: "Shorts", price: 19.99, description: "Breathable cotton shorts.", image: "/images/40.jpg" },
  { name: "Formal Shoes", price: 89.99, description: "Elegant formal shoes for office wear.", image: "/images/41.jpg" },
  { name: "Casual Shoes", price: 59.99, description: "Everyday comfort footwear.", image: "/images/42.jpg" },
  { name: "Raincoat", price: 49.99, description: "Waterproof and lightweight raincoat.", image: "/images/43.jpg" },
  { name: "Blazer", price: 119.99, description: "Formal blazer ideal for meetings.", image: "/images/44.jpg" },
  { name: "Graphic T-Shirt", price: 22.99, description: "Trendy printed graphic tee.", image: "/images/45.jpg" },
  { name: "Sports Watch", price: 69.99, description: "Water-resistant digital sports watch.", image: "/images/46.jpg" },
  { name: "Duffel Bag", price: 44.99, description: "Strong travel duffel bag.", image: "/images/47.jpg" },
  { name: "Cardigan", price: 39.99, description: "Soft knitted cardigan sweater.", image: "/images/48.jpg" }
]);

    console.log('Seeded products');
  }
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
} catch (err) {
  console.error('MongoDB connection error:', err);
}
