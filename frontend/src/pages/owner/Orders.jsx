import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function OwnerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    api.get('/orders/owner')
      .then(({ data }) => setOrders(data))
      .catch(() => toast('Failed to load orders', 'error'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>Customer Orders</h2>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} for your products</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛍</div>
            <h3>No orders yet</h3>
            <p>Orders placed for your products will appear here</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Client</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {order.productId?.imageUrl && (
                          <img src={order.productId.imageUrl} alt=""
                            style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }} />
                        )}
                        <span style={{ fontWeight: 500 }}>{order.productId?.name}</span>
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
