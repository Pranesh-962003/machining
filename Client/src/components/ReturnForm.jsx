import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const today = () => new Date().toISOString().split('T')[0];

const ReturnForm = ({ order }) => {
  const { addReturn } = useContext(AppContext);

  const [accepted, setAccepted] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [rework, setRework] = useState(0);
  const [scrap, setScrap] = useState(0);
  const [returnDate, setReturnDate] = useState(today());
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await addReturn(order._id, {
      accepted_qty: Number(accepted),
      rejected_qty: Number(rejected),
      rework_qty: Number(rework),
      scrap_qty: Number(scrap),
      return_date: returnDate,
      notes,
    });

    if (ok) {
      setAccepted(0);
      setRejected(0);
      setRework(0);
      setScrap(0);
      setReturnDate(today());
      setNotes('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-semibold">Record Return (QC Breakdown)</h3>
        <span className="text-xs text-slate-500">Pending: {order.pending}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Accepted</label>
          <input
            type="number"
            min="0"
            value={accepted}
            onChange={(e) => setAccepted(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-600 mb-1">Rejected</label>
          <input
            type="number"
            min="0"
            value={rejected}
            onChange={(e) => setRejected(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-600 mb-1">Rework</label>
          <input
            type="number"
            min="0"
            value={rework}
            onChange={(e) => setRework(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-600 mb-1">Scrap</label>
          <input
            type="number"
            min="0"
            value={scrap}
            onChange={(e) => setScrap(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3">
        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          required
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <input
          type="text"
          placeholder="QC Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
        />

        <button
          type="submit"
          disabled={order.pending <= 0}
          className="w-full bg-slate-900 text-white rounded px-4 py-1.5 text-sm font-medium hover:bg-slate-800 disabled:bg-slate-300 cursor-pointer"
        >
          Record Return
        </button>
      </div>
    </form>
  );
};

export default ReturnForm;