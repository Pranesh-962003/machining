import express from 'express';
import { addDispatch, addReturn, createOrder, getAllOrders, getOrderDetail, reverseEntry } from '../controllers/Order.js';
import { checkOrder } from '../middleware/orderMiddleware.js';

const router = express.Router();

router.get('/', getAllOrders);
router.post('/', createOrder);

router.get('/:id', checkOrder, getOrderDetail);
router.post('/:id/dispatches', checkOrder, addDispatch);
router.post('/:id/returns', checkOrder, addReturn);
router.post('/:id/reversals', checkOrder, reverseEntry);

export default router;