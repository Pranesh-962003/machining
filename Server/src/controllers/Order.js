import Order from '../models/Order.js';
import Dispatch from '../models/Dispatch.js';
import Return from '../models/Return.js';

export const createOrder = async (req, res) => {
  try {
    const { order_number, subcontractor, item_name, ordered_qty, process_name, rate_per_piece, expected_return_date } = req.body;

    if (!order_number || !subcontractor || !item_name || !process_name || ordered_qty <= 0 || rate_per_piece < 0 || !expected_return_date) {
      return res.status(400).json({ error: 'All fields are required and quantity must be > 0' });
    }

    const order = await Order.create({
      order_number,
      subcontractor,
      item_name,
      ordered_qty,
      process_name,
      rate_per_piece,
      expected_return_date,
    });

    res.status(201).json(order);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ error: 'Order number already exists' });
    res.status(500).json({ error: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ expected_return_date: 1 });
    const dispatches = await Dispatch.find();
    const returns = await Return.find();

    res.status(200).json({ orders, dispatches, returns });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getOrderDetail = async (req, res) => {
  try {
    const order = req.order; 
    const dispatches = await Dispatch.find({ order_id: order._id }).sort({ createdAt: 1 });
    const returns = await Return.find({ order_id: order._id }).sort({ createdAt: 1 });

    res.status(200).json({ order, dispatches, returns });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addDispatch = async (req, res) => {
  try {
    const { dc_number, qty, dispatch_date, notes } = req.body;
    const order = req.order;

    const pastDispatches = await Dispatch.find({ order_id: order._id });
    
    
    let totalSent = 0;

    for (const d of pastDispatches) totalSent += d.qty;
    console.log(totalSent);
    

    const remaining = order.ordered_qty - totalSent;
    if (!dc_number || qty <= 0 || qty > remaining || !dispatch_date) {
      return res.status(400).json({ error: `Cannot dispatch ${qty}. Only ${remaining} left.` });
    }

 

    const dispatch = await Dispatch.create({
      order_id: order._id,
      dc_number,
      qty,
      dispatch_date,
      notes,
    });

    res.status(201).json(dispatch);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ error: 'DC number already exists' });
    res.status(400).json({ error: error.message });
  }
};

export const addReturn = async (req, res) => {
  try {
    const { accepted_qty = 0, rejected_qty = 0, rework_qty = 0, scrap_qty = 0, return_date, notes } = req.body;
    const newReturnTotal = accepted_qty + rejected_qty + rework_qty + scrap_qty;
    const order = req.order;

    const pastDispatches = await Dispatch.find({ order_id: order._id });
    const pastReturns = await Return.find({ order_id: order._id });

    let totalSent = 0;
    for (const d of pastDispatches) totalSent += d.qty;

    let totalReturned = 0;
    for (const r of pastReturns) {
      totalReturned += r.accepted_qty + r.rejected_qty + r.rework_qty + r.scrap_qty;
    }

    const pending = totalSent - totalReturned;
    if (newReturnTotal <= 0 || newReturnTotal > pending || !return_date) {
      return res.status(400).json({ error: `Return (${newReturnTotal}) exceeds pending (${pending})` });
    }

   
    const returned = await Return.create({
      order_id: order._id,
      accepted_qty,
      rejected_qty,
      rework_qty,
      scrap_qty,
      return_date,
      notes,
    });

    res.status(201).json(returned);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const reverseEntry = async (req, res) => {
  try {
    const { entry_type, entry_id, reason } = req.body;
    const order = req.order;
    const today = new Date().toISOString().split('T')[0];

    if (entry_type === 'DISPATCH') {
      const old = await Dispatch.findById(entry_id);
      if (!old || old.reversal_of_id) return res.status(400).json({ error: 'Invalid dispatch entry' });
      if (await Dispatch.findOne({ reversal_of_id: old._id })) return res.status(409).json({ error: 'Already reversed' });

      const pastDispatches = await Dispatch.find({ order_id: order._id });
      const pastReturns = await Return.find({ order_id: order._id });
      let sent = 0;
      for (const d of pastDispatches) sent += d.qty;
      let returned = 0;
      for (const r of pastReturns) returned += r.accepted_qty + r.rejected_qty + r.rework_qty + r.scrap_qty;

      if (sent - returned < old.qty) {
        return res.status(400).json({ error: 'Pieces already returned. Reverse return first.' });
      }

      const rev = await Dispatch.create({
        order_id: order._id,
        dc_number: `REV-${old.dc_number}-${Date.now().toString().slice(-3)}`,
        qty: -old.qty,
        dispatch_date: today,
        notes: reason || `Reversal of ${old.dc_number}`,
        reversal_of_id: old._id,
      });
      return res.status(201).json(rev);
    }

    if (entry_type === 'RETURN') {
      const old = await Return.findById(entry_id);
      if (!old || old.reversal_of_id) return res.status(400).json({ error: 'Invalid return entry' });
      if (await Return.findOne({ reversal_of_id: old._id })) return res.status(409).json({ error: 'Already reversed' });

      const rev = await Return.create({
        order_id: order._id,
        accepted_qty: -old.accepted_qty,
        rejected_qty: -old.rejected_qty,
        rework_qty: -old.rework_qty,
        scrap_qty: -old.scrap_qty,
        return_date: today,
        notes: reason || 'Reversal of return',
        reversal_of_id: old._id,
      });
      return res.status(201).json(rev);
    }

    res.status(400).json({ error: 'Invalid entry_type' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};