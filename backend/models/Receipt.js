import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const receiptSchema = new Schema({
  userId: { type: String, default: 'mock-user' },
  items: Array,
  total: Number,
  name: String,
  email: String,
  createdAt: { type: Date, default: Date.now }
});
export default model('Receipt', receiptSchema);
