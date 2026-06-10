import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function AddProduct() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const editProduct = location.state?.product;
  const isEdit = Boolean(editProduct);

  const [form, setForm] = useState({
    name: editProduct?.name || '',
    quantity: editProduct?.quantity || '',
    price: editProduct?.price || '',
    description: editProduct?.description || '',
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(editProduct?.imageUrl || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = e => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('quantity', form.quantity);
      fd.append('price', form.price);
      fd.append('description', form.description);
      if (image) fd.append('image', image);

      if (isEdit) {
        await api.put(`/products/${editProduct._id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast('Product updated successfully!', 'success');
      } else {
        await api.post('/products', fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast('Product added successfully!', 'success');
        setForm({ name: '', quantity: '', price: '', description: '' });
        setImage(null);
        setPreview('');
      }
      navigate('/owner/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => navigate('/owner/products');

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <h2>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <p>{isEdit ? 'Update your product details' : 'List a new product on Shopora'}</p>
        </div>

        <div className="card" style={{ padding: 28 }}>
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input className="form-control" name="name" placeholder="e.g. Floral Kurti"
                value={form.name} onChange={handleChange} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label>Quantity (Stock)</label>
                <input className="form-control" name="quantity" type="number" min="0"
                  placeholder="e.g. 100" value={form.quantity} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input className="form-control" name="price" type="number" min="0" step="0.01"
                  placeholder="e.g. 299" value={form.price} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea className="form-control" name="description" placeholder="Describe your product..."
                value={form.description} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Product Image</label>
              <input type="file" accept="image/*" onChange={handleImage}
                style={{ padding: '8px 0', fontSize: 14 }} />
              {preview && (
                <img src={preview} alt="Preview" style={{
                  marginTop: 12, width: '100%', maxHeight: 200, objectFit: 'cover',
                  borderRadius: 10, border: '2px solid var(--pink-bg)'
                }} />
              )}
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button className="btn btn-primary" type="submit" disabled={loading}
                style={{ flex: 1, justifyContent: 'center', padding: '12px' }}>
                {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
              </button>
              {isEdit && (
                <button type="button" className="btn btn-secondary" onClick={handleCancel}
                  style={{ flex: 1, justifyContent: 'center', padding: '12px' }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
