import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import DispatchForm from '../components/DispatchForm';
import ReturnForm from '../components/ReturnForm';

const OrderDetail = () => {
  const { selectedOrder: order, setSelectedId, setError, reverseEntry, currency } = useContext(AppContext);

  const handleBack = () => {
    setError('');
    setSelectedId(null);
  };

  return (
    <div>
      <button
        onClick={handleBack}
        className="mb-4 bg-slate-200 text-slate-800 px-3 py-1.5 rounded text-sm hover:bg-slate-300 cursor-pointer"
      >
        ← Back to Dashboard
      </button>

      {/* Order Header */}
      <div className="bg-white border border-slate-200 rounded p-4 mb-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div>
            <h2 className="text-lg font-bold">
              {order.order_number} — {order.item_name}
            </h2>
            <p className="text-sm text-slate-600">
              Subcontractor: <b>{order.subcontractor}</b> | Process: <b>{order.process_name}</b> | Rate:{' '}
              <b>{currency}{order.rate_per_piece}/pc</b>
            </p>
          </div>

          <div className="text-sm">
            <span className="mr-3">
              Due: <b>{order.expected_return_date}</b>
            </span>
            <span className="font-semibold">{order.status}</span>
            {order.is_overdue && (
              <span className="ml-2 text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                OVERDUE
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Reconciliation Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 mb-6">
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Ordered</div>
          <div className="text-lg font-bold">{order.ordered_qty}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Sent</div>
          <div className="text-lg font-bold">{order.sent}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Accepted</div>
          <div className="text-lg font-bold text-green-700">{order.accepted}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Rejected</div>
          <div className="text-lg font-bold text-red-600">{order.rejected}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Rework</div>
          <div className="text-lg font-bold text-amber-600">{order.rework}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Scrap</div>
          <div className="text-lg font-bold text-slate-700">{order.scrap}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-3 text-center">
          <div className="text-xs text-slate-500">Pending</div>
          <div className="text-lg font-bold">{order.pending}</div>
        </div>
      </div>

      {/* Dispatch & Return Action Forms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <DispatchForm order={order} />
        <ReturnForm order={order} />
      </div>

      {/* Dispatch History Table */}
      <div className="bg-white border border-slate-200 rounded overflow-x-auto mb-6">
        <h3 className="text-base font-semibold p-3 border-b border-slate-200">Dispatch History</h3>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="p-2.5">Date</th>
              <th className="p-2.5">DC #</th>
              <th className="p-2.5">Qty</th>
              <th className="p-2.5">Notes</th>
              <th className="p-2.5">Action</th>
            </tr>
          </thead>
          <tbody>
            {order.dispatches.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-3 text-center text-slate-500">
                  No dispatches recorded yet.
                </td>
              </tr>
            ) : (
              order.dispatches.map((d) => {
                const alreadyReversed = order.dispatches.some((x) => x.reversal_of_id === d._id);
                return (
                  <tr key={d._id} className="border-b border-slate-200">
                    <td className="p-2.5">{d.dispatch_date}</td>
                    <td className="p-2.5 font-medium">{d.dc_number}</td>
                    <td className="p-2.5">{d.qty}</td>
                    <td className="p-2.5 text-slate-600">{d.notes || '-'}</td>
                    <td className="p-2.5">
                      {!d.reversal_of_id && !alreadyReversed ? (
                        <button
                          onClick={() => reverseEntry(order._id, 'DISPATCH', d._id)}
                          className="text-xs bg-slate-200 hover:bg-slate-300 px-2.5 py-1 rounded cursor-pointer"
                        >
                          Reverse
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {d.reversal_of_id ? 'Reversal Entry' : 'Reversed'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Return History Table */}
      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <h3 className="text-base font-semibold p-3 border-b border-slate-200">Return History</h3>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="p-2.5">Date</th>
              <th className="p-2.5">Accepted</th>
              <th className="p-2.5">Rejected</th>
              <th className="p-2.5">Rework</th>
              <th className="p-2.5">Scrap</th>
              <th className="p-2.5">Notes</th>
              <th className="p-2.5">Action</th>
            </tr>
          </thead>
          <tbody>
            {order.returns.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-3 text-center text-slate-500">
                  No returns recorded yet.
                </td>
              </tr>
            ) : (
              order.returns.map((r) => {
                const alreadyReversed = order.returns.some((x) => x.reversal_of_id === r._id);
                return (
                  <tr key={r._id} className="border-b border-slate-200">
                    <td className="p-2.5">{r.return_date}</td>
                    <td className="p-2.5">{r.accepted_qty}</td>
                    <td className="p-2.5">{r.rejected_qty}</td>
                    <td className="p-2.5">{r.rework_qty}</td>
                    <td className="p-2.5">{r.scrap_qty}</td>
                    <td className="p-2.5 text-slate-600">{r.notes || '-'}</td>
                    <td className="p-2.5">
                      {!r.reversal_of_id && !alreadyReversed ? (
                        <button
                          onClick={() => reverseEntry(order._id, 'RETURN', r._id)}
                          className="text-xs bg-slate-200 hover:bg-slate-300 px-2.5 py-1 rounded cursor-pointer"
                        >
                          Reverse
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {r.reversal_of_id ? 'Reversal Entry' : 'Reversed'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetail;