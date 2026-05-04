import React, { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getDashboard().then(res => { setData(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  const { stats, recentRentals } = data;

  const statCards = [
    { label: 'Total Cars', value: stats.totalCars, color: 'bg-blue-600' },
    { label: 'Available', value: stats.availableCars, color: 'bg-green-600' },
    { label: 'Rented', value: stats.rentedCars, color: 'bg-yellow-600' },
    { label: 'Customers', value: stats.totalCustomers, color: 'bg-purple-600' },
    { label: 'Active Rentals', value: stats.activeRentals, color: 'bg-orange-600' },
    { label: 'Completed', value: stats.completedRentals, color: 'bg-teal-600' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, color: 'bg-emerald-600' }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map(card => (
          <div key={card.label} className={`${card.color} text-white rounded-lg p-6 shadow-lg`}>
            <p className="text-sm opacity-80">{card.label}</p>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Recent Rentals</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">Car</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Dates</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentRentals.map(rental => (
                <tr key={rental._id} className="border-b">
                  <td className="px-4 py-3">{rental.carId?.model}</td>
                  <td className="px-4 py-3">{rental.customerId?.name}</td>
                  <td className="px-4 py-3">{new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">${rental.totalAmount}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-sm text-white ${rental.status === 'active' ? 'bg-blue-500' : rental.status === 'completed' ? 'bg-green-500' : 'bg-red-500'}`}>{rental.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
