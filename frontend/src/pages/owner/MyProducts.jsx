import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const toast = useToast();

  const fetch = async () => {
    try {
      const { data } = await api.get('/products/my');
      setProducts(data);
    } catch {
      toast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product permanently?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast('Product deleted', 'success');
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch {
      toast('Failed to delete', 'error');
    }
  };

  const handleEdit = (product) => {
    navigate('/owner/add-product', { state: { product } });
  };

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>My Products</h2>
            <p>{products.length} product{products.length !== 1 ? 's' : ''} listed</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/owner/add-product')}>
            + Add Product
          </button>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No products yet</h3>
            <p>Start by adding your first product</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }}
              onClick={() => navigate('/owner/add-product')}>Add Product</button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(product => {
              const img = product.imageUrl
                ? product.imageUrl
                : `https://placehold.co/280x180/fdf2f8/f43397?text=${encodeURIComponent(product.name)}`;
              return (
                <div className="card" key={product._id} style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 160, overflow: 'hidden' }}>
                    <img src={img} alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <h4 style={{ fontSize: 15, fontWeight: 700 }}>{product.name}</h4>
                    <p style={{ fontSize: 13, color: 'var(--gray)', flex: 1 }}>{product.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: 17, color: 'var(--pink)', fontFamily: 'Syne, sans-serif' }}>
                        ₹{product.price}
                      </span>
                      <span style={{ fontSize: 12, color: product.quantity > 0 ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>
                        {product.quantity} in stock
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}
                        onClick={() => handleEdit(product)}>✏️ Edit</button>
                      <button className="btn btn-danger btn-sm" style={{ flex: 1 }}
                        onClick={() => handleDelete(product._id)}>🗑 Delete</button>
                    </div>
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
