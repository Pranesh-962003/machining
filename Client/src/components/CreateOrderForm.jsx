import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const initialForm = {
  order_number: '',
  subcontractor: '',
  item_name: '',
  ordered_qty: '',
  process_name: '',
  rate_per_piece: '',
  expected_return_date: '',
};

const CreateOrderForm = () => {
  const { createOrder } = useContext(AppContext);
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    console.log(form);
    
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await createOrder({
      ...form,
      ordered_qty: Number(form.ordered_qty),
      rate_per_piece: Number(form.rate_per_piece),
    });
    if (ok) setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded p-4 mb-6">
      <h2 className="text-base font-semibold mb-3">Create Job Work Order</h2>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input
          name="order_number"
          placeholder="Order # (JWO-102)"
          value={form.order_number}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          name="subcontractor"
          placeholder="Subcontractor"
          value={form.subcontractor}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          name="item_name"
          placeholder="Item Name"
          value={form.item_name}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          type="number"
          name="ordered_qty"
          min="1"
          placeholder="Ordered Qty"
          value={form.ordered_qty}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          name="process_name"
          placeholder="Process (e.g. Polishing)"
          value={form.process_name}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          type="number"
          name="rate_per_piece"
          min="0"
          step="0.01"
          placeholder="Rate per Piece"
          value={form.rate_per_piece}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          type="date"
          name="expected_return_date"
          value={form.expected_return_date}
          onChange={handleChange}
          required
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        />
        <button
          type="submit"
          className="bg-slate-900 text-white rounded px-4 py-1.5 text-sm font-medium hover:bg-slate-800 cursor-pointer"
        >
          + Create Order
        </button>
      </div>
    </form>
  );
};

export default CreateOrderForm;