import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  BadgeDollarSign, TrendingUp, Clock, CheckCircle, XCircle,
  Download, Filter, Users, CreditCard, Wallet, Smartphone, Landmark
} from 'lucide-react';

const API = 'http://localhost:5000/api';

const METHOD_ICONS = {
  Cash: Wallet,
  Card: CreditCard,
  UPI: Smartphone,
  'Net Banking': Landmark,
};

const statusCfg = {
  Paid:    { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle },
  Pending: { bg: 'bg-orange-100',  text: 'text-orange-700',  icon: Clock },
  Failed:  { bg: 'bg-red-100',     text: 'text-red-700',     icon: XCircle },
};

const DoctorPayments = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const headers = { Authorization: `Bearer ${user?.token}` };

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API}/payments/doctor`, { headers });
        let data = await res.json();
        if (res.ok) {
          if (data.length === 0) {
            data = [
              { _id: 'mock_pay_1', amount: 1500, status: 'Paid', method: 'Card', billNumber: 'BILL-1001', createdAt: new Date().toISOString(), patient: { name: 'Eleanor Pena', email: 'eleanor@example.com' }, appointment: { type: 'Specialist Consultation', date: new Date().toISOString(), time: '10:00 AM', mode: 'In-person' } },
              { _id: 'mock_pay_2', amount: 1000, status: 'Pending', method: 'UPI', billNumber: 'BILL-1002', createdAt: new Date().toISOString(), patient: { name: 'John Doe', email: 'john@example.com' }, appointment: { type: 'Routine Checkup', date: new Date().toISOString(), time: '11:30 AM', mode: 'Video Call' } },
              { _id: 'mock_pay_3', amount: 2000, status: 'Paid', method: 'Cash', billNumber: 'BILL-1003', createdAt: new Date(Date.now() - 86400000).toISOString(), patient: { name: 'Jane Smith', email: 'jane@example.com' }, appointment: { type: 'Follow-up', date: new Date(Date.now() - 86400000).toISOString(), time: '09:00 AM', mode: 'In-person' } },
              { _id: 'mock_pay_4', amount: 500, status: 'Failed', method: 'Net Banking', billNumber: 'BILL-1004', createdAt: new Date(Date.now() - 172800000).toISOString(), patient: { name: 'Alice Walker', email: 'alice@example.com' }, appointment: { type: 'Consultation', date: new Date(Date.now() - 172800000).toISOString(), time: '02:00 PM', mode: 'Audio Call' } },
            ];
          }
          setPayments(data);
        }
        else toast.error(data.message || 'Failed to load payments.');
      } catch {
        toast.error('Could not reach the server.');
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
    // eslint-disable-next-line
  }, []);

  const handleDownloadBill = (p) => {
    const app = p.appointment;
    const appDate = app?.date ? new Date(app.date).toLocaleDateString('en-IN') : 'N/A';
    const content = `
╔══════════════════════════════════════════════════╗
         MEDIPREDICTA — OFFICIAL PAYMENT BILL
╚══════════════════════════════════════════════════╝

  Bill No.      : ${p.billNumber}
  Date          : ${new Date(p.createdAt).toLocaleString('en-IN')}

──────────────────────────────────────────────────
  PATIENT DETAILS
──────────────────────────────────────────────────
  Name          : ${p.patient?.name || 'N/A'}
  Email         : ${p.patient?.email || 'N/A'}

──────────────────────────────────────────────────
  APPOINTMENT DETAILS
──────────────────────────────────────────────────
  Doctor        : ${p.doctor?.name || 'N/A'}
  Type          : ${app?.type || 'General Consultation'}
  Mode          : ${app?.mode || 'In-person'}
  Date          : ${appDate}
  Time          : ${app?.time || 'N/A'}
  Appt. Status  : ${app?.status || 'N/A'}

──────────────────────────────────────────────────
  PAYMENT DETAILS
──────────────────────────────────────────────────
  Amount Paid   : ₹${Number(p.amount).toFixed(2)}
  Method        : ${p.method}
  Payment Status: ${p.status}
  ${p.notes ? `Notes         : ${p.notes}` : ''}

══════════════════════════════════════════════════
  Thank you for choosing Medipredicta Healthcare!
══════════════════════════════════════════════════
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bill_${p.billNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Bill downloaded!');
  };

  const filtered = filter === 'All' ? payments : payments.filter(p => p.status === filter);

  const totalRevenue = payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const totalPaid = payments.filter(p => p.status === 'Paid').length;
  const totalPending = payments.filter(p => p.status === 'Pending').length;
  const uniquePatients = new Set(payments.map(p => p.patient?._id)).size;

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[--color-primary]"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[--color-primary] to-blue-900 p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-[--color-secondary]/20 rounded-full blur-2xl -mb-10 pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight drop-shadow-md mb-2 flex items-center gap-3">
            <BadgeDollarSign className="w-9 h-9 text-blue-200" /> Patient Payments
          </h1>
          <p className="text-blue-100 font-medium text-sm md:text-base opacity-90">
            Track all payments made by your patients for their appointments.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Paid Transactions', value: totalPaid, icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pending', value: totalPending, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Unique Patients', value: uniquePatients, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4">
            <div className={`p-3 rounded-xl ${k.bg} shrink-0`}>
              <k.icon className={`w-6 h-6 ${k.color}`} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{k.label}</p>
              <p className="text-2xl font-black text-gray-800">{k.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter + Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
            <Filter className="w-5 h-5 text-[--color-primary]" /> All Patient Payments
          </h2>
          <div className="flex gap-2 flex-wrap">
            {['All', 'Paid', 'Pending', 'Failed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
                  filter === f
                    ? 'bg-[--color-primary] text-white border-[--color-primary] shadow'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[--color-primary] hover:text-[--color-primary]'
                }`}
              >
                {f} {f !== 'All' && `(${payments.filter(p => p.status === f).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <BadgeDollarSign className="w-14 h-14 mx-auto mb-3 text-gray-200" />
            <p className="font-medium text-gray-500">No payments found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Patient</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Appointment</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Date</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Amount</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Method</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Bill</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const cfg = statusCfg[p.status] || statusCfg.Pending;
                  const MethodIcon = METHOD_ICONS[p.method] || Wallet;
                  const appDate = p.appointment?.date
                    ? new Date(p.appointment.date).toLocaleDateString('en-IN')
                    : 'N/A';
                  return (
                    <tr
                      key={p._id}
                      className={`border-b border-gray-50 hover:bg-blue-50/40 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/40'}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[--color-primary] flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {p.patient?.name?.substring(0, 2).toUpperCase() || 'PT'}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{p.patient?.name || 'N/A'}</p>
                            <p className="text-xs text-gray-400">{p.patient?.email || ''}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {p.appointment?.type || 'Consultation'}
                        <p className="text-xs text-gray-400 font-normal">{p.appointment?.mode || ''}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {appDate}
                        <p className="text-xs text-gray-400">{p.appointment?.time || ''}</p>
                      </td>
                      <td className="px-6 py-4 font-black text-[--color-primary]">
                        ₹{Number(p.amount).toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1.5 text-gray-600">
                          <MethodIcon className="w-4 h-4 text-gray-400" /> {p.method}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${cfg.bg} ${cfg.text}`}>
                          <cfg.icon className="w-3.5 h-3.5" /> {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDownloadBill(p)}
                          className="flex items-center gap-1.5 bg-gray-50 hover:bg-[--color-primary] text-gray-600 hover:text-white border border-gray-200 hover:border-[--color-primary] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                        >
                          <Download className="w-3.5 h-3.5" /> Bill
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorPayments;
