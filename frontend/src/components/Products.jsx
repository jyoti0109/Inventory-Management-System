import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', price: '', stock: '', description: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = () =>
    API.get('/products')
      .then(r => setProducts(r.data))
      .catch(() => setError('Cannot connect to backend. Make sure the server is running on port 8000.'));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await API.post('/products', { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) });
      setMsg('Product added!');
      setForm({ name: '', sku: '', price: '', stock: '', description: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error adding product. Is the backend running?');
    }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error deleting product');
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <form onSubmit={submit}>
        <input placeholder="Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input placeholder="SKU (unique) *" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} required />
        <input type="number" placeholder="Price *" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <input type="number" placeholder="Stock *" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required />
        <input placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <button type="submit">Add Product</button>
      </form>
      {error && <p className="error">❌ {error}</p>}
      {msg && <p className="success">✅ {msg}</p>}
      <table>
        <thead><tr><th>Name</th><th>SKU</th><th>Price</th><th>Stock</th><th>Description</th><th>Action</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td><span className="badge">{p.sku}</span></td>
              <td>₹{p.price}</td>
              <td className={p.stock < 5 ? 'low-stock' : ''}>{p.stock} {p.stock < 5 ? '⚠️' : ''}</td>
              <td>{p.description}</td>
              <td><button className="delete-btn" onClick={() => del(p.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}