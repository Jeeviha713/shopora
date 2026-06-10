import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/my');
      setOrders(data);
    } catch {
      toast('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Remove this order?')) return;
    try {
      await api.delete(`/orders/${id}`);
      toast('Order removed', 'success');
      setOrders(prev => prev.filter(o => o._id !== id));
    } catch {
      toast('Failed to delete order', 'error');
    }
  };

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>My Orders</h2>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No orders yet</h3>
            <p>Your placed orders will appear here</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.map(order => {
              const p = order.productId;
              const img = p?.imageUrl
                ? p.imageUrl
                : `https://placehold.co/80x80/fdf2f8/f43397?text=${encodeURIComponent(p?.name || 'P')}`;
              return (
                <div key={order._id} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <img src={img} alt={p?.name}
                      style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                        <h4 style={{ fontSize: 15, fontWeight: 700 }}>{p?.name}</h4>
                        <span className="badge badge-green">{order.status}</span>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--gray)', margin: '4px 0', lineHeight: 1.4 }}>
                        {p?.description}
                      </p>
                      <div style={{ display: 'flex', gap: 20, marginTop: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 13 }}>
                          <span style={{ color: 'var(--gray)' }}>Qty: </span>
                          <strong>{order.quantity}</strong>
                        </span>
                        <span style={{ fontSize: 13 }}>
                          <span style={{ color: 'var(--gray)' }}>Price: </span>
                          <strong>₹{order.price}</strong>
                        </span>
                        <span style={{ fontSize: 13 }}>
                          <span style={{ color: 'var(--gray)' }}>Total: </span>
                          <strong style={{ color: 'var(--pink)' }}>₹{order.price * order.quantity}</strong>
                        </span>
                        <span style={{ fontSize: 12, color: 'var(--gray)' }}>
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit', month: 'short', year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(order._id)}>
                      🗑 Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
