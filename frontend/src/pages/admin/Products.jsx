import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    api.get('/admin/products')
      .then(({ data }) => setProducts(data))
      .catch(() => toast('Failed to load products', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>All Products</h2>
          <p>Complete product catalog across the platform</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{products.length}</div>
            <div className="stat-label">Total Products</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--green)' }}>
            <div className="stat-value">{products.filter(p => p.quantity > 0).length}</div>
            <div className="stat-label">In Stock</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--orange)' }}>
            <div className="stat-value">₹{totalValue.toLocaleString('en-IN')}</div>
            <div className="stat-label">Total Inventory Value</div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Owner</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => {
                const img = product.imageUrl
                  ? product.imageUrl
                  : `https://placehold.co/40x40/fdf2f8/f43397?text=P`;
                return (
                  <tr key={product._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={img} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 500 }}>{product.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--gray)' }}>{product.description?.slice(0, 40)}...</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{product.ownerId?.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray)' }}>{product.ownerId?.email}</div>
                    </td>
                    <td style={{ fontWeight: 600 }}>₹{product.price}</td>
                    <td>
                      <span style={{
                        color: product.quantity > 10 ? 'var(--green)' : product.quantity > 0 ? 'var(--orange)' : 'var(--red)',
                        fontWeight: 600
                      }}>
                        {product.quantity}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--pink)' }}>
                      ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                    </td>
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
