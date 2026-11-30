import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const SummaryCards = () => {
  const { orders } = useContext(AppContext);

  let openOrders = 0;
  let overdueOrders = 0;
  let piecesWithSubcontractors = 0;

  for (const order of orders) {
    if (order.status !== 'Closed') openOrders++;
    if (order.is_overdue) overdueOrders++;
    piecesWithSubcontractors += order.pending;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-white border border-slate-200 rounded p-4">
        <p className="text-sm text-slate-500">Open Orders</p>
        <p className="text-2xl font-bold mt-1">{openOrders}</p>
      </div>

      <div className="bg-white border border-slate-200 rounded p-4">
        <p className="text-sm text-slate-500">Overdue Orders</p>
        <p className={`text-2xl font-bold mt-1 ${overdueOrders > 0 ? 'text-red-600' : ''}`}>
          {overdueOrders}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded p-4">
        <p className="text-sm text-slate-500">Pieces with Subcontractors</p>
        <p className="text-2xl font-bold mt-1">{piecesWithSubcontractors}</p>
      </div>
    </div>
  );
};

export default SummaryCards;;