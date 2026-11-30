export const enrichOrder = (order, allDispatches, allReturns) => {
  const dispatches = allDispatches.filter((d) => d.order_id === order._id);
  const returns = allReturns.filter((r) => r.order_id === order._id);

  
  let sent = 0;
  for (const d of dispatches) {
    sent += d.qty;
  }

  let accepted = 0;
  let rejected = 0;
  let rework = 0;
  let scrap = 0;

  for (const r of returns) {
    accepted += r.accepted_qty;
    rejected += r.rejected_qty;
    rework += r.rework_qty;
    scrap += r.scrap_qty;
  }

  const totalReturned = accepted + rejected + rework + scrap;
  const pending = sent - totalReturned;

  let status = 'Open';
  if (sent === 0) status = 'Open';
  else if (sent === order.ordered_qty && pending === 0) status = 'Closed';
  else if (totalReturned > 0) status = 'Partially Returned';
  else if (sent < order.ordered_qty) status = 'Partially Dispatched';
  else status = 'In Process';

  const today = new Date().toISOString().split('T')[0];
  const is_overdue = status !== 'Closed' && order.expected_return_date < today;

  return {
    ...order,
    sent,
    accepted,
    rejected,
    rework,
    scrap,
    totalReturned,
    pending,
    remaining: order.ordered_qty - sent,
    status,
    is_overdue,
    dispatches,
    returns,
  };
};