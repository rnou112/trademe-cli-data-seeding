import mongoose from 'mongoose';
export const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  start_price: {
    type: Number,
    required: true
  },
  reserve_price: {
    type: Number
  }
});