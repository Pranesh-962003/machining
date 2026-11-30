import { useContext } from 'react';
import { AppContext } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import OrderDetail from './pages/OrderDetail';

const App = () => {
  const { selectedOrder, error } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Job Work Order Management</h1>

        {error && (
          <div className="bg-red-100 text-red-800 border border-red-300 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {selectedOrder ? <OrderDetail /> : <Dashboard />}
      </div>
    </div>
  );
};

export default App;