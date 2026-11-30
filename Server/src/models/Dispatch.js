import mongoose from 'mongoose';

const dispatchSchema = new mongoose.Schema(
  {
    order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    dc_number: { type: String, required: true, unique: true },
    qty: { type: Number, required: true },
    dispatch_date: { type: String, required: true },
    notes: { type: String, default: '' },
    reversal_of_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Dispatch', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Dispatch', dispatchSchema);