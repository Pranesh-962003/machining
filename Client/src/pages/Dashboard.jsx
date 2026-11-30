import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import SummaryCards from '../components/SummaryCards';
import CreateOrderForm from '../components/CreateOrderForm';

const Dashboard = () => {
  const { orders, setSelectedId, setError } = useContext(AppContext);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [overdueOnly, setOverdueOnly] = useState(false);

  // Client-side filtering
  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'ALL' && o.status !== statusFilter) return false;
    if (overdueOnly && !o.is_overdue) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        o.order_number.toLowerCase().includes(q) ||
        o.subcontractor.toLowerCase().includes(q) ||
        o.item_name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const openDetail = (id) => {
    setError('');
    setSelectedId(id);
  };

  return (
    <div>
      <SummaryCards />
      <CreateOrderForm />

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded p-3 mb-4 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search order #, subcontractor, or item..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 rounded px-3 py-1.5 text-sm flex-1 min-w-[200px]"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        >
          <option value="ALL">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Partially Dispatched">Partially Dispatched</option>
          <option value="In Process">In Process</option>
          <option value="Partially Returned">Partially Returned</option>
          <option value="Closed">Closed</option>
        </select>

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={overdueOnly}
            onChange={(e) => setOverdueOnly(e.target.checked)}
          />
          Overdue Only
        </label>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="p-3">Order #</th>
              <th className="p-3">Subcontractor</th>
              <th className="p-3">Item</th>
              <th className="p-3">Ordered</th>
              <th className="p-3">Sent</th>
              <th className="p-3">Returned</th>
              <th className="p-3">Pending</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="9" className="p-4 text-center text-slate-500">
                  No job work orders found.
                </td>
              </tr>
            ) : (
              filteredOrders.map((o) => (
                <tr
                  key={o._id}
                  onClick={() => openDetail(o._id)}
                  className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  <td className="p-3 font-semibold">{o.order_number}</td>
                  <td className="p-3">{o.subcontractor}</td>
                  <td className="p-3">{o.item_name}</td>
                  <td className="p-3">{o.ordered_qty}</td>
                  <td className="p-3">{o.sent}</td>
                  <td className="p-3">{o.totalReturned}</td>
                  <td className="p-3 font-semibold">{o.pending}</td>
                  <td className="p-3">{o.expected_return_date}</td>
                  <td className="p-3">
                    <span>{o.status}</span>
                    {o.is_overdue && (
                      <span className="ml-2 text-xs font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded">
                        OVERDUE
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;