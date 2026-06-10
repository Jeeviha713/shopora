import { useState } from 'react';

export default function ProductCard({ product, onOrder, onAddToCart, showActions = true }) {
  const [qty, setQty] = useState(1);
  const [warning, setWarning] = useState('');
  const [orderMsg, setOrderMsg] = useState('');

  const updateQty = (val) => {
    const n = Math.max(1, val);
    if (n > product.quantity) {
      setWarning(`Only ${product.quantity} units available`);
    } else {
      setWarning('');
    }
    setQty(n);
  };

  const handleOrder = async () => {
    if (qty > product.quantity) return;
    await onOrder(product._id, qty);
    setOrderMsg('Order Placed! 🎉');
    setQty(1);
    setTimeout(() => setOrderMsg(''), 2500);
  };

  const handleCart = async () => {
    if (qty > product.quantity) return;
    await onAddToCart(product._id, qty);
    setQty(1);
  };

  const img = product.imageUrl
    ? product.imageUrl
    : `https://placehold.co/280x180/fdf2f8/f43397?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="card product-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', overflow: 'hidden', height: 180 }}>
        <img
          src={img}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: 'white', borderRadius: 20, padding: '3px 10px',
          fontSize: 12, fontWeight: 600, color: product.quantity > 0 ? '#00c853' : '#f44336',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          {product.quantity > 0 ? `${product.quantity} left` : 'Out of Stock'}
        </div>
      </div>

      <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--dark)', lineHeight: 1.3 }}>
          {product.name}
        </h4>
        <p style={{ fontSize: 13, color: 'var(--gray)', lineHeight: 1.4, flex: 1 }}>
          {product.description}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--pink)', fontFamily: 'Syne, sans-serif' }}>
            ₹{product.price}
          </span>
          {product.ownerId?.name && (
            <span style={{ fontSize: 11, color: 'var(--gray)' }}>by {product.ownerId.name}</span>
          )}
        </div>

        {showActions && (
          <>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => updateQty(qty - 1)}>−</button>
              <input
                className="qty-input"
                type="number"
                value={qty}
                min={1}
                max={product.quantity}
                onChange={e => updateQty(parseInt(e.target.value) || 1)}
              />
              <button className="qty-btn" onClick={() => updateQty(qty + 1)}>+</button>
              <span style={{ fontSize: 12, color: 'var(--gray)' }}>units</span>
            </div>
            {warning && <div className="alert alert-warning" style={{ padding: '6px 10px', fontSize: 12, marginBottom: 0 }}>{warning}</div>}
            {orderMsg && <div className="alert alert-success" style={{ padding: '6px 10px', fontSize: 12, marginBottom: 0 }}>{orderMsg}</div>}
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={handleOrder}
                disabled={product.quantity === 0 || qty > product.quantity}
              >
                Order
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ flex: 1 }}
                onClick={handleCart}
                disabled={product.quantity === 0 || qty > product.quantity}
              >
                🛒 Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
