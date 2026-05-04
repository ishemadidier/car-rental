import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reportAPI } from '../services/api';

export default function Bill() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getBill(id).then(res => { setBill(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!bill) return <div className="text-center py-12">Bill not found</div>;

  const handlePrint = () => window.print();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Rental Bill</h1>
        <button onClick={() => navigate(-1)} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">Back</button>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto" id="bill-content">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-blue-800">Car Rental Management System</h2>
          <p className="text-gray-600">Rental Invoice</p>
        </div>
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="font-bold text-gray-700 mb-2">Bill To:</h3>
            <p>{bill.customer.name}</p>
            <p>{bill.customer.phone}</p>
            <p>{bill.customer.email}</p>
            <p>{bill.customer.address}</p>
          </div>
          <div className="text-right">
            <p className="font-bold">Invoice #: {bill.rentalId.substring(0, 8)}</p>
            <p>Date: {new Date(bill.generatedAt).toLocaleDateString()}</p>
            <p>Period: {new Date(bill.startDate).toLocaleDateString()} - {new Date(bill.endDate).toLocaleDateString()}</p>
          </div>
        </div>
        <table className="w-full mb-8">
          <thead className="bg-gray-100">
            <tr><th className="px-4 py-3 text-left">Description</th><th className="px-4 py-3 text-left">Qty</th><th className="px-4 py-3 text-left">Rate</th><th className="px-4 py-3 text-right">Amount</th></tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="px-4 py-3">{bill.car.model} ({bill.car.year})</td><td className="px-4 py-3">{bill.days} days</td><td className="px-4 py-3">${bill.pricePerDay}/day</td><td className="px-4 py-3 text-right">${bill.totalAmount}</td></tr>
          </tbody>
        </table>
        <div className="flex justify-end mb-8">
          <div className="w-64">
            <div className="flex justify-between font-bold text-lg border-t pt-4"><span>Total:</span><span>${bill.totalAmount}</span></div>
          </div>
        </div>
        {bill.payments.length > 0 && (
          <div className="mb-8">
            <h3 className="font-bold text-gray-700 mb-3">Payment History:</h3>
            <table className="w-full">
              <thead className="bg-gray-100"><tr><th className="px-4 py-2 text-left">Date</th><th className="px-4 py-2 text-left">Method</th><th className="px-4 py-2 text-left">Amount</th><th className="px-4 py-2 text-left">Status</th></tr></thead>
              <tbody>
                {bill.payments.map(p => (<tr key={p._id} className="border-b"><td className="px-4 py-2">{new Date(p.paymentDate).toLocaleDateString()}</td><td className="px-4 py-2 capitalize">{p.method.replace('_', ' ')}</td><td className="px-4 py-2">${p.amount}</td><td className="px-4 py-2 capitalize">{p.status}</td></tr>))}
              </tbody>
            </table>
          </div>
        )}
        <div className="text-center text-gray-500 text-sm mt-8 print:hidden">
          <button onClick={handlePrint} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mr-3">Print Bill</button>
        </div>
      </div>
    </div>
  );
}
