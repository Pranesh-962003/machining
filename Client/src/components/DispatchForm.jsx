import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const today = () => new Date().toISOString().split('T')[0];

const DispatchForm = ({ order }) => {
  const { addDispatch } = useContext(AppContext);
  const [dcNumber, setDcNumber] = useState('');
  const [qty, setQty] = useState('');
  const [dispatchDate, setDispatchDate] = useState(today());
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await addDispatch(order._id, {
      dc_number: dcNumber,
      qty: Number(qty),
      dispatch_date: dispatchDate,
      notes,
    });

    if (ok) {
      setDcNumber('');
      setQty('');
      setDispatchDate(today());
      setNotes('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-semibold">Record Dispatch</h3>
        <span className="text-xs text-slate-500">Remaining: {order.remaining}</span>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="DC Number (e.g. DC-2026-02)"
          value={dcNumber}
          onChange={(e) => setDcNumber(e.target.value)}
          required
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <input
          type="number"
          min="1"
          max={order.remaining}
          placeholder="Quantity to Dispatch"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          required
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <input
          type="date"
          value={dispatchDate}
          onChange={(e) => setDispatchDate(e.target.value)}
          required
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <input
          type="text"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <button
          type="submit"
          disabled={order.remaining <= 0}
          className="w-full bg-slate-900 text-white rounded px-4 py-1.5 text-sm font-medium hover:bg-slate-800 disabled:bg-slate-300 cursor-pointer"
        >
          Dispatch Material
        </button>
      </div>
    </form>
  );
};

export default DispatchForm;