
import Order from '../models/Order.js';

export const checkOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

 
    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    req.order = order;
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};