import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const toast = useToast();

  const fetchCart = async () => {
    try {
      const { data } = await api.get('/cart');
      setCart(data);
    } catch {
      toast('Failed to load cart', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleCancel = async (productId) => {
    try {
      await api.delete(`/cart/item/${productId}`);
      toast('Removed from cart', 'success');
      fetchCart();
    } catch {
      toast('Failed to remove item', 'error');
    }
  };

  const handleBuyNow = async (productId) => {
    setActionLoading(prev => ({ ...prev, [productId]: true }));
    try {
      await api.post(`/cart/buy/${productId}`);
      toast('Order placed successfully! 🎉', 'success');
      fetchCart();
    } catch (err) {
      toast(err.response?.data?.message || 'Purchase failed', 'error');
    } finally {
      setActionLoading(prev => ({ ...prev, [productId]: false }));
    }
  };

  const totalItems = cart.items?.length || 0;
  const totalAmount = cart.items?.reduce((sum, item) => {
    return sum + (item.productId?.price || 0) * item.quantity;
  }, 0) || 0;

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>My Cart</h2>
          <p>{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
        </div>

        {totalItems === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add products to your cart to see them here</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {cart.items.map(item => {
                const p = item.productId;
                if (!p) return null;
                const img = p.imageUrl
                  ? p.imageUrl
                  : `https://placehold.co/80x80/fdf2f8/f43397?text=${encodeURIComponent(p.name)}`;
                return (
                  <div key={p._id} className="card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <img src={img} alt={p.name}
                        style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.name}</h4>
                        <p style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 10, lineHeight: 1.4 }}>
                          {p.description}
                        </p>
                        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: 13 }}>
                            <span style={{ color: 'var(--gray)' }}>Qty: </span><strong>{item.quantity}</strong>
                          </span>
                          <span style={{ fontSize: 13 }}>
                            <span style={{ color: 'var(--gray)' }}>Price: </span><strong>₹{p.price}</strong>
                          </span>
                          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--pink)' }}>
                            ₹{p.price * item.quantity}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleBuyNow(p._id)}
                          disabled={actionLoading[p._id]}
                        >
                          {actionLoading[p._id] ? '...' : 'Buy Now'}
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleCancel(p._id)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart summary */}
            <div className="card" style={{ padding: 24, position: 'sticky', top: 80 }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, marginBottom: 20 }}>
                Order Summary
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {cart.items.map(item => item.productId && (
                  <div key={item.productId._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: 'var(--gray)' }}>{item.productId.name} × {item.quantity}</span>
                    <span>₹{item.productId.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'Syne, sans-serif', fontSize: 16 }}>Total</strong>
                  <strong style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, color: 'var(--pink)' }}>
                    ₹{totalAmount}
                  </strong>
                </div>
              </div>
              <p style={{ fontSize: 12, color: 'var(--gray)', marginTop: 12, textAlign: 'center' }}>
                Click "Buy Now" on each item to place order
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
