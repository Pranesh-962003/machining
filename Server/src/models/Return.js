import mongoose from 'mongoose';

const returnSchema = new mongoose.Schema(
  {
    order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    accepted_qty: { type: Number, default: 0 },
    rejected_qty: { type: Number, default: 0 },
    rework_qty: { type: Number, default: 0 },
    scrap_qty: { type: Number, default: 0 },
    return_date: { type: String, required: true },
    notes: { type: String, default: '' },
    reversal_of_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Return', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Return', returnSchema);