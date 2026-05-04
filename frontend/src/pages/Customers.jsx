import React, { useState, useEffect } from 'react';
import { customerAPI } from '../services/api';
import Modal from '../components/Modal';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', licenseNumber: '', address: '' });
  const [loading, setLoading] = useState(true);

  const fetchCustomers = () => customerAPI.getAll(search ? { search } : {}).then(res => { setCustomers(res.data); setLoading(false); }).catch(() => setLoading(false));

  useEffect(() => { fetchCustomers(); }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await customerAPI.update(editing._id, form);
      else await customerAPI.create(form);
      setModalOpen(false); setEditing(null); setForm({ name: '', phone: '', email: '', licenseNumber: '', address: '' });
      fetchCustomers();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleEdit = (c) => { setEditing(c); setForm(c); setModalOpen(true); };
  const handleDelete = async (id) => { if (window.confirm('Delete?')) { await customerAPI.delete(id); fetchCustomers(); } };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Customers</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="px-4 py-2 border rounded-lg" />
          <button onClick={() => { setEditing(null); setForm({ name: '', phone: '', email: '', licenseNumber: '', address: '' }); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Add Customer</button>
        </div>
      </div>
      {loading ? <div className="text-center py-12">Loading...</div> : (
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr><th className="px-4 py-3 text-left">Name</th><th className="px-4 py-3 text-left">Phone</th><th className="px-4 py-3 text-left">Email</th><th className="px-4 py-3 text-left">License No</th><th className="px-4 py-3 text-left">Address</th><th className="px-4 py-3 text-left">Actions</th></tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{c.name}</td><td className="px-4 py-3">{c.phone}</td><td className="px-4 py-3">{c.email}</td><td className="px-4 py-3">{c.licenseNumber}</td><td className="px-4 py-3">{c.address}</td>
                  <td className="px-4 py-3"><button onClick={() => handleEdit(c)} className="text-blue-600 hover:underline mr-3">Edit</button><button onClick={() => handleDelete(c._id)} className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} title={editing ? 'Edit Customer' : 'Add Customer'}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Name</label><input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Phone</label><input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Email</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">License Number</label><input type="text" value={form.licenseNumber} onChange={e => setForm({ ...form, licenseNumber: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Address</label><textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">{editing ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
