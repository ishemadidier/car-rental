import React, { useState, useEffect } from 'react';
import { paymentAPI, rentalAPI } from '../services/api';
import Modal from '../components/Modal';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [rentals, setRentals] = useState([]);
  const [form, setForm] = useState({ rentalId: '', amount: '', paymentDate: '', method: 'cash', status: 'completed' });
  const [loading, setLoading] = useState(true);

  const fetchPayments = () => paymentAPI.getAll().then(res => { setPayments(res.data); setLoading(false); }).catch(() => setLoading(false));

  useEffect(() => { fetchPayments(); }, []);
  useEffect(() => { if (modalOpen) rentalAPI.getAll({ status: 'active' }).then(res => setRentals(res.data)); }, [modalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await paymentAPI.create(form);
      setModalOpen(false);
      setForm({ rentalId: '', amount: '', paymentDate: '', method: 'cash', status: 'completed' });
      fetchPayments();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => { if (window.confirm('Delete?')) { await paymentAPI.delete(id); fetchPayments(); } };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Payments</h1>
        <button onClick={() => setModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Record Payment</button>
      </div>
      {loading ? <div className="text-center py-12">Loading...</div> : (
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr><th className="px-4 py-3 text-left">Rental ID</th><th className="px-4 py-3 text-left">Amount</th><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-left">Method</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Actions</th></tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{p.rentalId?._id?.substring(0, 8)}...</td><td className="px-4 py-3">${p.amount}</td><td className="px-4 py-3">{new Date(p.paymentDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">{p.method.replace('_', ' ')}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-sm text-white ${p.status === 'completed' ? 'bg-green-500' : p.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'}`}>{p.status}</span></td>
                  <td className="px-4 py-3"><button onClick={() => handleDelete(p._id)} className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Record Payment">
        <form onSubmit={handleSubmit}>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Rental</label><select value={form.rentalId} onChange={e => { const r = rentals.find(x => x._id === e.target.value); setForm({ ...form, rentalId: e.target.value, amount: r?.totalAmount || '' }); }} className="w-full px-3 py-2 border rounded" required><option value="">Select Rental</option>{rentals.map(r => <option key={r._id} value={r._id}>#{r._id.substring(0, 8)} - ${r.totalAmount}</option>)}</select></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Amount</label><input type="number" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Date</label><input type="date" value={form.paymentDate} onChange={e => setForm({ ...form, paymentDate: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Method</label><select value={form.method} onChange={e => setForm({ ...form, method: e.target.value })} className="w-full px-3 py-2 border rounded"><option value="cash">Cash</option><option value="credit_card">Credit Card</option><option value="debit_card">Debit Card</option><option value="online">Online</option></select></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 border rounded"><option value="completed">Completed</option><option value="pending">Pending</option><option value="refunded">Refunded</option></select></div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Record Payment</button>
        </form>
      </Modal>
    </div>
  );
}
