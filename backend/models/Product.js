import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const productSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String } // optional image URL/path
});
export default model('Product', productSchema);
