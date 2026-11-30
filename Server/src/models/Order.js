import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    order_number: { type: String, required: true, unique: true },
    subcontractor: { type: String, required: true },
    item_name: { type: String, required: true },
    ordered_qty: { type: Number, required: true, min: 1 },
    process_name: { type: String, required: true },
    rate_per_piece: { type: Number, required: true, min: 0 },
    expected_return_date: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);