import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function AdminCarts() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    api.get('/admin/carts')
      .then(({ data }) => setCarts(data.filter(c => c.items?.length > 0)))
      .catch(() => toast('Failed to load carts', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const totalCartValue = carts.reduce((sum, cart) =>
    sum + cart.items.reduce((s, item) =>
      s + (item.productId?.price || 0) * item.quantity, 0), 0);

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>All Carts</h2>
          <p>Current cart states of all platform clients</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{carts.length}</div>
            <div className="stat-label">Active Carts</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--orange)' }}>
            <div className="stat-value">₹{totalCartValue.toLocaleString('en-IN')}</div>
            <div className="stat-label">Total Cart Value</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--purple)' }}>
            <div className="stat-value">{carts.reduce((s, c) => s + c.items.length, 0)}</div>
            <div className="stat-label">Total Cart Items</div>
          </div>
        </div>

        {carts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>No active carts</h3>
            <p>No clients have items in their carts right now</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {carts.map(cart => {
              const cartTotal = cart.items.reduce((s, item) =>
                s + (item.productId?.price || 0) * item.quantity, 0);
              return (
                <div key={cart._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  {/* Cart header */}
                  <div style={{
                    padding: '14px 20px',
                    background: 'linear-gradient(135deg, var(--pink-bg), #f3e8ff)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderBottom: '1px solid #f0f0f0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--pink), var(--purple))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 700, fontSize: 14
                      }}>
                        {cart.clientId?.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{cart.clientId?.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray)' }}>{cart.clientId?.email}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: 'var(--gray)' }}>
                        {cart.items.length} item{cart.items.length !== 1 ? 's' : ''}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--pink)', fontFamily: 'Syne, sans-serif' }}>
                        ₹{cartTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Cart items */}
                  <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {cart.items.map((item, idx) => {
                      const p = item.productId;
                      if (!p) return null;
                      const img = p.imageUrl || `https://placehold.co/48x48/fdf2f8/f43397?text=P`;
                      return (
                        <div key={idx} style={{
                          display: 'flex', alignItems: 'center', gap: 12,
                          padding: '10px 0',
                          borderBottom: idx < cart.items.length - 1 ? '1px solid #f3f4f6' : 'none'
                        }}>
                          <img src={img} alt={p.name}
                            style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--gray)', marginTop: 2 }}>{p.description?.slice(0, 50)}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: 13 }}>
                              <span style={{ color: 'var(--gray)' }}>Qty: </span>
                              <strong>{item.quantity}</strong>
                            </div>
                            <div style={{ fontSize: 13 }}>
                              <span style={{ color: 'var(--gray)' }}>₹{p.price} × {item.quantity} = </span>
                              <strong style={{ color: 'var(--pink)' }}>₹{p.price * item.quantity}</strong>
                            </div>
                          </div>
                        </div>
                      );
                    })}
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
