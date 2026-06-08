import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  CreditCard, Receipt, CheckCircle, Clock, AlertTriangle,
  Download, Wallet, Smartphone, Landmark, DollarSign, ChevronRight
} from 'lucide-react';

const API = 'http://localhost:5000/api';

const METHOD_ICONS = {
  Cash: Wallet,
  Card: CreditCard,
  UPI: Smartphone,
  'Net Banking': Landmark,
};

const statusColor = (s) => {
  if (s === 'Paid') return 'bg-emerald-100 text-emerald-700';
  if (s === 'Pending') return 'bg-orange-100 text-orange-700';
  return 'bg-red-100 text-red-700';
};

const Payments = () => {
  const { user } = useContext(AuthContext);
  const [tab, setTab] = useState('pay');
  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paidAppIds, setPaidAppIds] = useState(new Set());

  // Form state
  const [selectedApp, setSelectedApp] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Cash');
  const [notes, setNotes] = useState('');

  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${user?.token}` };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [appRes, payRes] = await Promise.all([
          fetch(`${API}/appointments`, { headers }),
          fetch(`${API}/payments/mine`, { headers }),
        ]);
        let appData = appRes.ok ? await appRes.json() : [];
        let payData = payRes.ok ? await payRes.json() : [];

        // --- Mock Data Injection for Demonstration ---
        if (appData.length === 0) {
          appData = [
            {
              _id: 'mock_app_1',
              date: new Date(Date.now() + 86400000).toISOString(),
              time: '10:00 AM',
              type: 'General Consultation',
              status: 'Confirmed',
              doctor: { name: 'Smith' }
            }
          ];
        }
        if (payData.length === 0) {
          payData = [
            {
              _id: 'mock_pay_1',
              amount: 1500,
              status: 'Paid',
              method: 'Card',
              billNumber: 'BILL-MOCK-1',
              createdAt: new Date(Date.now() - 86400000).toISOString(),
              appointment: {
                type: 'Specialist Consultation',
                date: new Date(Date.now() - 86400000).toISOString(),
                time: '11:00 AM'
              },
              doctor: { name: 'Johnson' }
            },
            {
              _id: 'mock_pay_2',
              amount: 1000,
              status: 'Paid',
              method: 'UPI',
              billNumber: 'BILL-MOCK-2',
              createdAt: new Date(Date.now() - 172800000).toISOString(),
              appointment: {
                type: 'Routine Checkup',
                date: new Date(Date.now() - 172800000).toISOString(),
                time: '09:00 AM'
              },
              doctor: { name: 'Smith' }
            }
          ];
        }
        // ---------------------------------------------

        setAppointments(appData);
        setPayments(payData);
        const paid = new Set(payData.filter(p => p.status === 'Paid').map(p => p.appointment?._id));
        setPaidAppIds(paid);
      } catch (err) {
        toast.error('Failed to load payment data.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
    // eslint-disable-next-line
  }, []);

  const unpaidAppointments = appointments.filter(
    a => (a.status === 'Confirmed' || a.status === 'Completed') && !paidAppIds.has(a._id)
  );

  const handlePay = async (e) => {
    e.preventDefault();
    if (!selectedApp || !amount || parseFloat(amount) <= 0) {
      toast.error('Please select an appointment and enter a valid amount.');
      return;
    }
    setSubmitting(true);

    // --- Mock Payment Intercept ---
    if (selectedApp === 'mock_app_1') {
      setTimeout(() => {
        const newPay = {
          _id: 'mock_pay_' + Date.now(),
          amount: parseFloat(amount),
          method,
          notes,
          status: 'Paid',
          billNumber: `BILL-${Math.floor(Math.random() * 10000)}`,
          createdAt: new Date().toISOString(),
          appointment: appointments.find(a => a._id === selectedApp),
          doctor: appointments.find(a => a._id === selectedApp)?.doctor
        };
        setPayments(prev => [newPay, ...prev]);
        setPaidAppIds(prev => new Set([...prev, selectedApp]));
        setSelectedApp('');
        setAmount('');
        setNotes('');
        toast.success('Payment successful! Bill generated.');
        setTab('bills');
        setSubmitting(false);
      }, 800);
      return;
    }
    // -----------------------------

    try {
      const res = await fetch(`${API}/payments`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ appointmentId: selectedApp, amount: parseFloat(amount), method, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setPayments(prev => [data, ...prev]);
      setPaidAppIds(prev => new Set([...prev, selectedApp]));
      setSelectedApp('');
      setAmount('');
      setNotes('');
      toast.success('Payment successful! Bill generated.');
      setTab('bills');
    } catch (err) {
      toast.error(err.message || 'Payment failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadBill = (payment) => {
    const app = payment.appointment;
    const appDate = app?.date ? new Date(app.date).toLocaleDateString('en-IN') : 'N/A';
    const content = `
╔══════════════════════════════════════════════════╗
         MEDIPREDICTA — OFFICIAL PAYMENT BILL
╚══════════════════════════════════════════════════╝

  Bill No.      : ${payment.billNumber}
  Date          : ${new Date(payment.createdAt).toLocaleString('en-IN')}

──────────────────────────────────────────────────
  PATIENT DETAILS
──────────────────────────────────────────────────
  Name          : ${payment.patient?.name || 'N/A'}
  Email         : ${payment.patient?.email || 'N/A'}

──────────────────────────────────────────────────
  APPOINTMENT DETAILS
──────────────────────────────────────────────────
  Doctor        : ${payment.doctor?.name || 'N/A'}
  Type          : ${app?.type || 'General Consultation'}
  Mode          : ${app?.mode || 'In-person'}
  Date          : ${appDate}
  Time          : ${app?.time || 'N/A'}
  Appt. Status  : ${app?.status || 'N/A'}

──────────────────────────────────────────────────
  PAYMENT DETAILS
──────────────────────────────────────────────────
  Amount Paid   : ₹${Number(payment.amount).toFixed(2)}
  Method        : ${payment.method}
  Payment Status: ${payment.status}
  ${payment.notes ? `Notes         : ${payment.notes}` : ''}

══════════════════════════════════════════════════
  Thank you for choosing Medipredicta Healthcare!
  For queries, contact: support@medipredicta.com
══════════════════════════════════════════════════
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bill_${payment.billNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Bill downloaded!');
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[--color-primary]"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[--color-primary] to-blue-900 p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-[--color-secondary]/20 rounded-full blur-2xl -mb-10 pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight drop-shadow-md mb-2 flex items-center gap-3">
            <CreditCard className="w-9 h-9 text-blue-200" /> Payments & Bills
          </h1>
          <p className="text-blue-100 font-medium text-sm md:text-base opacity-90">
            Pay for your appointments and download official bills instantly.
          </p>
        </div>

        {/* Summary badges */}
        <div className="relative z-10 mt-6 flex flex-wrap gap-4">
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white">
            <p className="text-xs text-blue-200 mb-0.5">Total Paid</p>
            <p className="text-2xl font-bold">
              ₹{payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white">
            <p className="text-xs text-blue-200 mb-0.5">Bills Generated</p>
            <p className="text-2xl font-bold">{payments.length}</p>
          </div>
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white">
            <p className="text-xs text-blue-200 mb-0.5">Unpaid Appointments</p>
            <p className="text-2xl font-bold">{unpaidAppointments.length}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 bg-gray-50/80 backdrop-blur-sm border border-gray-200/60 rounded-2xl p-2 w-fit shadow-inner">
        {[
          { key: 'pay', label: 'Make Payment', icon: CreditCard },
          { key: 'bills', label: 'My Bills', icon: Receipt },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-base font-bold transition-all duration-300 ${
              tab === t.key
                ? 'bg-gradient-to-r from-[--color-primary] to-blue-700 text-white shadow-lg shadow-blue-900/20 scale-105'
                : 'bg-white text-gray-900 hover:bg-blue-50 hover:text-gray-950 hover:shadow border border-gray-100'
            }`}
          >
            <t.icon className="w-5 h-5" /> {t.label}
          </button>
        ))}
      </div>

      {/* ── TAB: Make Payment ── */}
      {tab === 'pay' && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[--color-secondary]" /> Pay for Appointment
          </h2>

          {unpaidAppointments.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <CheckCircle className="w-14 h-14 mx-auto mb-3 text-emerald-300" />
              <p className="font-medium text-gray-500">All cleared! No pending payments.</p>
              <p className="text-sm mt-1">Your confirmed/completed appointments are all paid.</p>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-6">
              {/* Appointment selector */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Appointment *</label>
                <select
                  value={selectedApp}
                  onChange={e => {
                    setSelectedApp(e.target.value);
                    // Auto-suggest fee
                    const found = unpaidAppointments.find(a => a._id === e.target.value);
                    if (found && !amount) setAmount('500');
                  }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[--color-primary] focus:border-transparent transition"
                  required
                >
                  <option value="">— Choose an appointment —</option>
                  {unpaidAppointments.map(app => (
                    <option key={app._id} value={app._id}>
                      {new Date(app.date).toLocaleDateString('en-IN')} at {app.time} — {app.type} with Dr. {app.doctor?.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Amount */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₹) *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                    <input
                      type="number"
                      min="1"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-gray-800 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[--color-primary] focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Cash', 'Card', 'UPI', 'Net Banking'].map(m => {
                      const Icon = METHOD_ICONS[m];
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMethod(m)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                            method === m
                              ? 'bg-[--color-primary] text-white border-[--color-primary] shadow-md'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[--color-primary] hover:text-[--color-primary]'
                          }`}
                        >
                          <Icon className="w-4 h-4" /> {m}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Any additional notes..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[--color-primary] focus:border-transparent transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-[--color-primary] to-blue-800 hover:from-blue-900 hover:to-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <><span className="animate-spin rounded-full h-4 w-4 border-t-2 border-white inline-block"></span> Processing…</>
                ) : (
                  <><CheckCircle className="w-5 h-5" /> Confirm & Pay ₹{amount ? Number(amount).toLocaleString('en-IN') : '0'}</>
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {/* ── TAB: My Bills ── */}
      {tab === 'bills' && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[--color-secondary]" /> Payment History
          </h2>

          {payments.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Receipt className="w-14 h-14 mx-auto mb-3 text-gray-200" />
              <p className="font-medium text-gray-500">No bills yet.</p>
              <p className="text-sm mt-1">Make your first payment to see your bills here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {payments.map(p => {
                const Icon = METHOD_ICONS[p.method] || Wallet;
                const appDate = p.appointment?.date
                  ? new Date(p.appointment.date).toLocaleDateString('en-IN')
                  : 'N/A';
                return (
                  <div
                    key={p._id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 border border-gray-100 rounded-2xl hover:shadow-md hover:border-blue-100 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[--color-primary]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <p className="font-bold text-gray-800 text-sm">{p.appointment?.type || 'Consultation'}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColor(p.status)}`}>
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Bill: <span className="font-mono text-gray-700">{p.billNumber}</span>
                        {' · '}Dr. {p.doctor?.name}
                        {' · '}{appDate} at {p.appointment?.time || ''}
                        {' · '}{p.method}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <p className="text-lg font-black text-[--color-primary]">
                        ₹{Number(p.amount).toLocaleString('en-IN')}
                      </p>
                      <button
                        onClick={() => handleDownloadBill(p)}
                        className="flex items-center gap-1.5 bg-gray-50 hover:bg-[--color-primary] text-gray-600 hover:text-white border border-gray-200 hover:border-[--color-primary] px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                      >
                        <Download className="w-3.5 h-3.5" /> Bill
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Payments;
