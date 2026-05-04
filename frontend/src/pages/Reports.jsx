import React, { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';

export default function Reports() {
  const [revenueData, setRevenueData] = useState(null);
  const [period, setPeriod] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getRevenue({ period }).then(res => { setRevenueData(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, [period]);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  const totalRevenue = revenueData.revenueByPeriod.reduce((sum, r) => sum + r.total, 0);
  const totalTransactions = revenueData.revenueByPeriod.reduce((sum, r) => sum + r.count, 0);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Reports & Analytics</h1>
        <select value={period} onChange={e => setPeriod(e.target.value)} className="px-4 py-2 border rounded-lg">
          <option value="month">Monthly</option>
          <option value="week">Weekly</option>
          <option value="year">Yearly</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between"><span>Total Revenue</span><span className="font-bold text-green-600">${totalRevenue.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Total Transactions</span><span className="font-bold">{totalTransactions}</span></div>
            <div className="flex justify-between"><span>Average per Transaction</span><span className="font-bold">${totalTransactions > 0 ? (totalRevenue / totalTransactions).toFixed(2) : '0.00'}</span></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Payment Methods</h2>
          <div className="space-y-3">
            {revenueData.methodBreakdown.map(m => (
              <div key={m._id} className="flex justify-between items-center">
                <span className="capitalize">{m._id.replace('_', ' ')}</span>
                <div className="flex items-center gap-4">
                  <div className="w-32 bg-gray-200 rounded-full h-3"><div className="bg-blue-600 h-3 rounded-full" style={{ width: `${(m.total / totalRevenue) * 100}%` }}></div></div>
                  <span className="font-bold w-20 text-right">${m.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Revenue Over Time</h2>
        <div className="space-y-3">
          {revenueData.revenueByPeriod.map(r => (
            <div key={r._id} className="flex items-center gap-4">
              <span className="w-24 font-medium">{r._id}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6"><div className="bg-emerald-500 h-6 rounded-full flex items-center justify-end pr-2" style={{ width: `${totalRevenue > 0 ? (r.total / totalRevenue) * 100 : 0}%` }}><span className="text-white text-xs">{r.count}</span></div></div>
              <span className="w-20 text-right font-bold">${r.total}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
