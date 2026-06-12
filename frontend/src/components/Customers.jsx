import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = () =>
    API.get('/customers')
      .then(r => setCustomers(r.data))
      .catch(() => setError('Cannot connect to backend. Make sure the server is running on port 8000.'));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await API.post('/customers', form);
      setMsg('Customer added!');
      setForm({ name: '', email: '', phone: '', address: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error adding customer');
    }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await API.delete(`/customers/${id}`);
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error deleting customer');
    }
  };

  return (
    <div>
      <h2>Customers</h2>
      <form onSubmit={submit}>
        <input placeholder="Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input type="email" placeholder="Email (unique) *" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <input placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
        <button type="submit">Add Customer</button>
      </form>
      {error && <p className="error">❌ {error}</p>}
      {msg && <p className="success">✅ {msg}</p>}
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Action</th></tr></thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.address}</td>
              <td><button className="delete-btn" onClick={() => del(c.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
