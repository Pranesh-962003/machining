import React, { createContext, useEffect, useState } from 'react';
import api from '../utils/api';
import { enrichOrder } from '../utils/orderMath';

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = '₹';
  const [rawData, setRawData] = useState({ orders: [], dispatches: [], returns: [] });
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    try {
      const { data } = await api.get('/');
      console.log(data);
      
      setRawData({
        orders: data.orders || [],
        dispatches: data.dispatches || [],
        returns: data.returns || [],
      });
    } catch (err) {
        console.log(err);
        
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const sendPost = async (endpoint, body) => {
    setError('');
    try {
      await api.post(endpoint, body);
      await fetchAll();
      return true;
    } catch (err) {
      setError(err.response?.data?.error || 'Action failed');
      return false;
    }
  };

  const createOrder = (orderData) => sendPost('/', orderData);
  const addDispatch = (orderId, dispatchData) => sendPost(`/${orderId}/dispatches`, dispatchData);
  const addReturn = (orderId, returnData) => sendPost(`/${orderId}/returns`, returnData);
  const reverseEntry = (orderId, entry_type, entry_id) =>
    sendPost(`/${orderId}/reversals`, { entry_type, entry_id, reason: 'User reversal' });

  const orders = rawData.orders.map((o) =>
    enrichOrder(o, rawData.dispatches, rawData.returns)
  );

  const selectedOrder = orders.find((o) => o._id === selectedId) || null;

  const value = {
    currency,
    orders,
    selectedOrder,
    setSelectedId,
    error,
    setError,
    createOrder,
    addDispatch,
    addReturn,
    reverseEntry,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};