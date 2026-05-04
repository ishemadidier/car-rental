import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { rentalAPI, carAPI, customerAPI } from '../services/api';
import Modal from '../components/Modal';

export default function Rentals() {
  const [rentals, setRentals] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [cars, setCars] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ carId: '', customerId: '', startDate: '', endDate: '' });
  const [addCarMode, setAddCarMode] = useState(false);
  const [newCar, setNewCar] = useState({ model: '', year: new Date().getFullYear(), plateNumber: '', pricePerDay: '', status: 'available' });
  const [loading, setLoading] = useState(true);

  const fetchRentals = () => rentalAPI.getAll(statusFilter ? { status: statusFilter } : {}).then(res => { setRentals(res.data); setLoading(false); }).catch(() => setLoading(false));

  useEffect(() => { fetchRentals(); }, [statusFilter]);
  useEffect(() => { carAPI.getAll({ status: 'available' }).then(res => setCars(res.data)); customerAPI.getAll().then(res => setCustomers(res.data)); }, [modalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await rentalAPI.create(form);
      setModalOpen(false);
      setForm({ carId: '', customerId: '', startDate: '', endDate: '' });
      fetchRentals();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleReturn = async (id) => { if (window.confirm('Mark as returned?')) { await rentalAPI.returnCar(id); fetchRentals(); } };
  const handleDelete = async (id) => { if (window.confirm('Delete?')) { await rentalAPI.delete(id); fetchRentals(); } };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      const res = await carAPI.create(newCar);
      setCars([...cars, res.data]);
      setForm({ ...form, carId: res.data._id });
      setNewCar({ model: '', year: new Date().getFullYear(), plateNumber: '', pricePerDay: '', status: 'available' });
      setAddCarMode(false);
    } catch (err) { alert(err.response?.data?.message || 'Error adding car'); }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Rentals</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button onClick={() => setModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">New Rental</button>
        </div>
      </div>
      {loading ? <div className="text-center py-12">Loading...</div> : (
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr><th className="px-4 py-3 text-left">Car</th><th className="px-4 py-3 text-left">Customer</th><th className="px-4 py-3 text-left">Start</th><th className="px-4 py-3 text-left">End</th><th className="px-4 py-3 text-left">Amount</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Actions</th></tr>
            </thead>
            <tbody>
              {rentals.map(r => (
                <tr key={r._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{r.carId?.model}</td><td className="px-4 py-3">{r.customerId?.name}</td><td className="px-4 py-3">{new Date(r.startDate).toLocaleDateString()}</td><td className="px-4 py-3">{new Date(r.endDate).toLocaleDateString()}</td><td className="px-4 py-3">${r.totalAmount}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-sm text-white ${r.status === 'active' ? 'bg-blue-500' : r.status === 'completed' ? 'bg-green-500' : 'bg-red-500'}`}>{r.status}</span></td>
                  <td className="px-4 py-3"><Link to={`/bill/${r._id}`} className="text-green-600 hover:underline mr-3">Bill</Link>{r.status === 'active' && <button onClick={() => handleReturn(r._id)} className="text-orange-600 hover:underline mr-3">Return</button>}<button onClick={() => handleDelete(r._id)} className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="New Rental">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-gray-700">Car</label>
              {!addCarMode && <button type="button" onClick={() => setAddCarMode(true)} className="text-sm text-blue-600 hover:underline">+ Add New Car</button>}
              {addCarMode && <button type="button" onClick={() => setAddCarMode(false)} className="text-sm text-gray-500 hover:underline">Back to Select</button>}
            </div>
            {!addCarMode ? (
              <select value={form.carId} onChange={e => setForm({ ...form, carId: e.target.value })} className="w-full px-3 py-2 border rounded" required>
                <option value="">Select Car</option>
                {cars.map(c => <option key={c._id} value={c._id}>{c.model} ({c.year}) - ${c.pricePerDay}/day</option>)}
              </select>
            ) : (
              <div className="border rounded p-3 bg-gray-50 space-y-2">
                <input type="text" placeholder="Model (e.g. Toyota Camry)" value={newCar.model} onChange={e => setNewCar({ ...newCar, model: e.target.value })} className="w-full px-3 py-2 border rounded" required />
                <div className="flex gap-2">
                  <input type="number" placeholder="Year" value={newCar.year} onChange={e => setNewCar({ ...newCar, year: e.target.value })} className="w-24 px-3 py-2 border rounded" required />
                  <input type="text" placeholder="Plate Number" value={newCar.plateNumber} onChange={e => setNewCar({ ...newCar, plateNumber: e.target.value })} className="flex-1 px-3 py-2 border rounded" required />
                </div>
                <div className="flex gap-2">
                  <input type="number" placeholder="Price/Day" value={newCar.pricePerDay} onChange={e => setNewCar({ ...newCar, pricePerDay: e.target.value })} className="flex-1 px-3 py-2 border rounded" required />
                </div>
                <button type="button" onClick={handleAddCar} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Add & Select Car</button>
              </div>
            )}
          </div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Customer</label><select value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })} className="w-full px-3 py-2 border rounded" required><option value="">Select Customer</option>{customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
          <div className="mb-3"><label className="block text-gray-700 mb-1">Start Date</label><input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">End Date</label><input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Create Rental</button>
        </form>
      </Modal>
    </div>
  );
}
