import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ customer_id: '', product_id: '', quantity: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    API.get('/orders').then(r => setOrders(r.data)).catch(() => {});
    API.get('/products').then(r => setProducts(r.data)).catch(() => {});
    API.get('/customers')
      .then(r => setCustomers(r.data))
      .catch(() => setError('Cannot connect to backend. Make sure the server is running on port 8000.'));
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await API.post('/orders', { customer_id: parseInt(form.customer_id), product_id: parseInt(form.product_id), quantity: parseInt(form.quantity) });
      setMsg('Order placed! Stock updated.');
      setForm({ customer_id: '', product_id: '', quantity: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error placing order');
    }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    try {
      await API.delete(`/orders/${id}`);
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error deleting order');
    }
  };

  const getCustomer = (id) => customers.find(c => c.id === id)?.name || id;
  const getProduct = (id) => products.find(p => p.id === id)?.name || id;

  return (
    <div>
      <h2>Orders</h2>
      <form onSubmit={submit}>
        <select value={form.customer_id} onChange={e => setForm({...form, customer_id: e.target.value})} required>
          <option value="">Select Customer *</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={form.product_id} onChange={e => setForm({...form, product_id: e.target.value})} required>
          <option value="">Select Product *</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
        </select>
        <input type="number" min="1" placeholder="Quantity *" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
        <button type="submit">Place Order</button>
      </form>
      {error && <p className="error">❌ {error}</p>}
      {msg && <p className="success">✅ {msg}</p>}
      <table>
        <thead><tr><th>ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              <td>{getCustomer(o.customer_id)}</td>
              <td>{getProduct(o.product_id)}</td>
              <td>{o.quantity}</td>
              <td>₹{o.total_price?.toFixed(2)}</td>
              <td><span className="badge">{o.status}</span></td>
              <td><button className="delete-btn" onClick={() => del(o.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}