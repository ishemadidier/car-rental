import React, { useState, useEffect } from 'react';
import { carAPI } from '../services/api';
import Modal from '../components/Modal';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [form, setForm] = useState({ model: '', year: '', plateNumber: '', pricePerDay: '', status: 'available' });
  const [loading, setLoading] = useState(true);

  const fetchCars = () => carAPI.getAll(search ? { search } : {}).then(res => { setCars(res.data); setLoading(false); }).catch(() => setLoading(false));

  useEffect(() => { fetchCars(); }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCar) await carAPI.update(editingCar._id, form);
      else await carAPI.create(form);
      setModalOpen(false);
      setEditingCar(null);
      setForm({ model: '', year: '', plateNumber: '', pricePerDay: '', status: 'available' });
      fetchCars();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleEdit = (car) => { setEditingCar(car); setForm(car); setModalOpen(true); };
  const handleDelete = async (id) => { if (window.confirm('Delete this car?')) { await carAPI.delete(id); fetchCars(); } };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Cars</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" placeholder="Search cars..." value={search} onChange={e => setSearch(e.target.value)} className="px-4 py-2 border rounded-lg" />
          <button onClick={() => { setEditingCar(null); setForm({ model: '', year: '', plateNumber: '', pricePerDay: '', status: 'available' }); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Add Car</button>
        </div>
      </div>
      {loading ? <div className="text-center py-12">Loading...</div> : (
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">Model</th>
                <th className="px-4 py-3 text-left">Year</th>
                <th className="px-4 py-3 text-left">Plate Number</th>
                <th className="px-4 py-3 text-left">Price/Day</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map(car => (
                <tr key={car._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{car.model}</td>
                  <td className="px-4 py-3">{car.year}</td>
                  <td className="px-4 py-3">{car.plateNumber}</td>
                  <td className="px-4 py-3">${car.pricePerDay}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-sm text-white ${car.status === 'available' ? 'bg-green-500' : car.status === 'rented' ? 'bg-blue-500' : 'bg-red-500'}`}>{car.status}</span></td>
                  <td className="px-4 py-3"><button onClick={() => handleEdit(car)} className="text-blue-600 hover:underline mr-3">Edit</button><button onClick={() => handleDelete(car._id)} className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingCar(null); }} title={editingCar ? 'Edit Car' : 'Add Car'}>
        <form onSubmit={handleSubmit}>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Model</label><input type="text" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Year</label><input type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Plate Number</label><input type="text" value={form.plateNumber} onChange={e => setForm({ ...form, plateNumber: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Price/Day</label><input type="number" step="0.01" value={form.pricePerDay} onChange={e => setForm({ ...form, pricePerDay: e.target.value })} className="w-full px-3 py-2 border rounded" required /></div>
          <div className="mb-4"><label className="block text-gray-700 mb-1">Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 border rounded"><option value="available">Available</option><option value="rented">Rented</option><option value="maintenance">Maintenance</option></select></div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">{editingCar ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
