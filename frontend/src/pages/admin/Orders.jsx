import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    api.get('/admin/orders')
      .then(({ data }) => setOrders(data))
      .catch(() => toast('Failed to load orders', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.price * o.quantity, 0);

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>All Orders</h2>
          <p>Every order placed across the platform</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{orders.length}</div>
            <div className="stat-label">Total Orders</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--green)' }}>
            <div className="stat-value">₹{totalRevenue.toLocaleString('en-IN')}</div>
            <div className="stat-label">Platform Revenue</div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Client</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => {
                const p = order.productId;
                const img = p?.imageUrl || `https://placehold.co/40x40/fdf2f8/f43397?text=P`;
                return (
                  <tr key={order._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={img} alt="" style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }} />
                        <span style={{ fontWeight: 500 }}>{p?.name}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{order.clientId?.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray)' }}>{order.clientId?.email}</div>
                    </td>
                    <td><strong>{order.quantity}</strong></td>
                    <td>₹{order.price}</td>
                    <td style={{ fontWeight: 700, color: 'var(--pink)' }}>₹{order.price * order.quantity}</td>
                    <td style={{ fontSize: 13, color: 'var(--gray)' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </td>
                    <td><span className="badge badge-green">{order.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
