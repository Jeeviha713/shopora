import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function ClientProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const toast = useToast();

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch {
      toast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleOrder = async (productId, quantity) => {
    try {
      await api.post('/orders', { productId, quantity });
      toast('Order Placed! 🎉', 'success');
      fetchProducts();
    } catch (err) {
      toast(err.response?.data?.message || 'Order failed', 'error');
    }
  };

  const handleAddToCart = async (productId, quantity) => {
    try {
      await api.post('/cart/add', { productId, quantity });
      toast('Your product is added to cart 🛒', 'info');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to add to cart', 'error');
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>All Products</h2>
          <p>Discover amazing products from our sellers</p>
        </div>

        <div style={{ marginBottom: 24, position: 'relative', maxWidth: 400 }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
          <input
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 40 }}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏪</div>
            <h3>No products found</h3>
            <p>Try a different search term</p>
          </div>
        ) : (
          <>
            <p style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 16 }}>
              Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="product-grid">
              {filtered.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onOrder={handleOrder}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
