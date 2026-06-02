import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Deliveries() {
  const [list, setList] = useState([]);
  const empty = { deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: '', shipmentNumber: '' };
  const [f, setF] = useState(empty);
  const [edit, setEdit] = useState(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const load = () => api.get('/deliveries').then(r => setList(r.data)).catch(() => setMessage('Failed to load deliveries'));
  useEffect(() => { load(); }, []);

  const submit = async e => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);
    try {
      if (edit) { await api.put('/deliveries/' + edit, f); setEdit(null); }
      else await api.post('/deliveries', f);
      setF(empty);
      setMessage(edit ? 'Delivery updated successfully!' : 'Delivery added successfully!');
      load();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Operation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const del = async id => {
    if (window.confirm('Delete this delivery?')) {
      setIsLoading(true);
      try {
        await api.delete('/deliveries/' + id);
        setMessage('Delivery deleted successfully!');
        load();
        setTimeout(() => setMessage(''), 3000);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Delete failed');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const startEdit = s => {
    setEdit(s.deliveryCode);
    setF({ ...s, deliveryDate: s.deliveryDate?.slice(0, 10) || '' });
    setMessage('');
  };

  const cancelEdit = () => {
    setEdit(null);
    setF(empty);
    setMessage('');
  };

  const inputClass = "w-full px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300";

  return (
    <div className="relative min-h-screen p-6 overflow-hidden">
      {/* ===== UNIFIED SYSTEM-WIDE ANIMATED BACKGROUND ===== */}
      <div className="absolute inset-0 -z-10">
        {/* Animated Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Decorative Animated Blobs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>
        
        {/* Particle Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/10 rounded-full animate-float"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 10 + 5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Form Section */}
      <div className="relative z-10 backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 mb-6 transform transition-all duration-500 hover:scale-[1.01]">
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl shadow-lg mb-3">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">{edit ? 'Edit Delivery' : 'Add New Delivery'}</h2>
          <p className="text-emerald-100 text-sm">Manage delivery records</p>
        </div>

        {message && (
          <div className={`mb-4 rounded-lg px-4 py-2 text-sm ${message.includes('successfully') ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-100' : 'bg-red-500/20 border border-red-400/50 text-red-100'}`}>
            <div className="flex items-center gap-2">
              {message.includes('successfully') ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
              <span>{message}</span>
            </div>
          </div>
        )}

        <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
          <input
            className={inputClass}
            placeholder="Delivery Code"
            value={f.deliveryCode}
            onChange={e => setF({ ...f, deliveryCode: e.target.value })}
            disabled={!!edit}
            required
          />
          <input
            className={inputClass}
            type="date"
            value={f.deliveryDate}
            onChange={e => setF({ ...f, deliveryDate: e.target.value })}
            required
          />
          <input
            className={inputClass}
            type="number"
            placeholder="Quantity Delivered"
            value={f.quantityDelivered}
            onChange={e => setF({ ...f, quantityDelivered: e.target.value })}
            required
          />
          <input
            className={inputClass}
            placeholder="Delivery Status"
            value={f.deliveryStatus}
            onChange={e => setF({ ...f, deliveryStatus: e.target.value })}
            required
          />
          <input
            className={inputClass}
            placeholder="Shipment Number"
            value={f.shipmentNumber}
            onChange={e => setF({ ...f, shipmentNumber: e.target.value })}
          />
          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-2 rounded-xl shadow-lg hover:from-emerald-600 hover:to-teal-700 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </div>
              ) : (
                `${edit ? 'Update' : 'Add'} Delivery`
              )}
            </button>
            {edit && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-6 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-300"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Deliveries Table Section */}
      <div className="relative z-10 backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 transform transition-all duration-500 hover:scale-[1.01]">
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl shadow-lg mb-3">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">Delivery Records</h2>
          <p className="text-emerald-100 text-sm">View and manage all deliveries</p>
        </div>

        <div className="overflow-x-auto rounded-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/20 backdrop-blur-sm">
              <tr>
                {['Code', 'Date', 'Qty', 'Status', 'Shipment', 'Actions'].map(h => (
                  <th key={h} className="p-3 text-white font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map(s => (
                <tr key={s.deliveryCode} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="p-3 text-emerald-100 font-medium">{s.deliveryCode}</td>
                  <td className="p-3 text-white/80">{s.deliveryDate?.slice(0, 10)}</td>
                  <td className="p-3 text-white/80">{s.quantityDelivered}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      s.deliveryStatus === 'Delivered' ? 'bg-emerald-500/30 text-emerald-200' :
                      s.deliveryStatus === 'Pending' ? 'bg-yellow-500/30 text-yellow-200' :
                      'bg-blue-500/30 text-blue-200'
                    }`}>
                      {s.deliveryStatus}
                    </span>
                   </td>
                  <td className="p-3 text-white/80">{s.shipmentNumber || '-'}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => startEdit(s)}
                      className="bg-amber-500/20 backdrop-blur-sm text-amber-200 px-3 py-1 rounded-lg text-xs font-medium hover:bg-amber-500/40 transition-all duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => del(s.deliveryCode)}
                      className="bg-red-500/20 backdrop-blur-sm text-red-200 px-3 py-1 rounded-lg text-xs font-medium hover:bg-red-500/40 transition-all duration-200"
                    >
                      Delete
                    </button>
                   </td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-white/50">
                    No delivery records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          10% { opacity: 0.5; }
          50% { transform: translateY(-100px) translateX(20px); opacity: 0.3; }
          90% { opacity: 0.5; }
          100% { transform: translateY(-200px) translateX(-20px); opacity: 0; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float linear infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
}