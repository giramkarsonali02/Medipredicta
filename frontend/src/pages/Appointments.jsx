import React, { useState, useEffect, useContext } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, Video, MapPin, User, X, Calendar } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

// ─── Demo schedules always shown in April 2026 ───────────────────────────────
const DEMO_APPOINTMENTS = [
    { _id: 'd1', date: '2026-04-02', time: '09:00', type: 'General Consultation', mode: 'In-person', status: 'Confirmed',  patient: { name: 'Albert Flores' }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd2', date: '2026-04-05', time: '11:30', type: 'Follow up',            mode: 'Video',     status: 'Confirmed',  patient: { name: 'Cody Fisher'    }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd3', date: '2026-04-07', time: '10:00', type: 'Checkup',              mode: 'In-person', status: 'Pending',    patient: { name: 'Bessie Cooper'  }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd4', date: '2026-04-09', time: '14:00', type: 'General Consultation', mode: 'In-person', status: 'Confirmed',  patient: { name: 'Eleanor Pena'   }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd5', date: '2026-04-11', time: '08:30', type: 'Follow up',            mode: 'Video',     status: 'Pending',    patient: { name: 'Robert Fox'     }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd6', date: '2026-04-14', time: '15:00', type: 'Checkup',              mode: 'In-person', status: 'Confirmed',  patient: { name: 'Jenny Wilson'   }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd7', date: '2026-04-16', time: '09:30', type: 'General Consultation', mode: 'In-person', status: 'In Progress',patient: { name: 'Mark Davis'     }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd8', date: '2026-04-18', time: '12:00', type: 'Follow up',            mode: 'Video',     status: 'Pending',    patient: { name: 'Lisa Thompson'  }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd9', date: '2026-04-21', time: '10:30', type: 'Checkup',              mode: 'In-person', status: 'Confirmed',  patient: { name: 'Tom Harris'     }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd10',date: '2026-04-23', time: '13:00', type: 'General Consultation', mode: 'In-person', status: 'Pending',    patient: { name: 'Anna Martinez'  }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd11',date: '2026-04-25', time: '11:00', type: 'Follow up',            mode: 'Video',     status: 'Confirmed',  patient: { name: 'Chris Brown'    }, doctor: { name: 'Dr. Sarah Wilson' } },
    { _id: 'd12',date: '2026-04-28', time: '16:00', type: 'Checkup',              mode: 'In-person', status: 'Confirmed',  patient: { name: 'Sophia Lee'     }, doctor: { name: 'Dr. James Carter'  } },
    { _id: 'd13',date: '2026-04-30', time: '09:00', type: 'General Consultation', mode: 'In-person', status: 'Pending',    patient: { name: 'James Clark'    }, doctor: { name: 'Dr. Sarah Wilson' } },
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const pad = (n) => String(n).padStart(2, '0');

const Appointments = () => {
    const { user } = useContext(AuthContext);
    const [apiAppointments, setApiAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);   // clicked calendar day
    const [viewMonth, setViewMonth] = useState(() => {
        const d = new Date();
        return { year: d.getFullYear(), month: d.getMonth() };  // 0-indexed month
    });
    const [formData, setFormData] = useState({
        doctor: '', date: '', time: '', type: 'General Consultation', mode: 'In-person', patientName: ''
    });

    // Combine demo + real API appointments
    const appointments = [...DEMO_APPOINTMENTS, ...apiAppointments];

    useEffect(() => {
        if (user) {
            fetchAppointments();
            fetchDoctors();
        }
    }, [user]);

    const fetchAppointments = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/appointments', {
                headers: { 'Authorization': `Bearer ${user.token}` }
            });
            const data = await res.json();
            if (res.ok) setApiAppointments(data);
        } catch (err) {
            console.error('Error fetching appointments', err);
        }
    };

    const fetchDoctors = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/auth/doctors', {
                headers: { 'Authorization': `Bearer ${user.token}` }
            });
            const data = await res.json();
            if (res.ok) setDoctors(data);
        } catch (err) {
            console.error('Error fetching doctors', err);
        }
    };

    const handleCreateAppointment = async (e) => {
        e.preventDefault();
        // For demo mode (doctor adding local appointment directly)
        const newDemo = {
            _id: `demo_${Date.now()}`,
            date: formData.date,
            time: formData.time,
            type: formData.type,
            mode: formData.mode,
            status: 'Pending',
            patient: { name: formData.patientName || user?.name || 'Patient' },
            doctor: { name: formData.doctor || user?.name || 'Doctor' },
        };

        if (user?.role === 'patient') {
            // Try real API first
            try {
                const res = await fetch('http://localhost:5000/api/appointments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
                    body: JSON.stringify(formData)
                });
                if (res.ok) {
                    toast.success('Appointment booked!');
                    await fetchAppointments();
                } else {
                    const err = await res.json();
                    toast.error(err.message || 'Error booking');
                    return;
                }
            } catch {
                toast.error('Server error');
                return;
            }
        } else {
            // Doctor: add locally so it shows on calendar immediately
            setApiAppointments(prev => [...prev, newDemo]);
            toast.success('Schedule added to calendar!');
        }

        setShowModal(false);
        setFormData({ doctor: '', date: '', time: '', type: 'General Consultation', mode: 'In-person', patientName: '' });
    };

    const handleStatusUpdate = async (id, status) => {
        // For demo appointments, update locally
        if (id.startsWith('d')) {
            toast.success(`Appointment ${status.toLowerCase()}`);
            return;
        }
        try {
            const res = await fetch(`http://localhost:5000/api/appointments/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
                body: JSON.stringify({ status })
            });
            if (res.ok) { toast.success(`Appointment ${status.toLowerCase()}`); fetchAppointments(); }
        } catch { toast.error('Error updating status'); }
    };

    // ── Calendar helpers ──────────────────────────────────────────────────────
    const { year, month } = viewMonth;
    const daysInMonth    = new Date(year, month + 1, 0).getDate();
    const firstDayIndex  = new Date(year, month, 1).getDay();
    const monthLabel     = new Date(year, month, 1).toLocaleString('default', { month: 'long', year: 'numeric' });

    const todayStr = `${new Date().getFullYear()}-${pad(new Date().getMonth() + 1)}-${pad(new Date().getDate())}`;

    const getDaysInMonth = () => {
        let calendar = [];
        let dayCount = 1;
        for (let i = 0; i < 42; i++) {
            if (i < firstDayIndex || dayCount > daysInMonth) {
                calendar.push({ date: null, dateStr: null, apps: [] });
            } else {
                const cellDateStr = `${year}-${pad(month + 1)}-${pad(dayCount)}`;
                const dayApps = appointments.filter(app => app.date && app.date.slice(0, 10) === cellDateStr);
                calendar.push({ date: dayCount, dateStr: cellDateStr, apps: dayApps });
                dayCount++;
            }
        }
        return calendar;
    };

    const prevMonth = () => setViewMonth(({ year, month }) =>
        month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 });
    const nextMonth = () => setViewMonth(({ year, month }) =>
        month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 });
    const goToday   = () => { const d = new Date(); setViewMonth({ year: d.getFullYear(), month: d.getMonth() }); };

    // Appointments for sidebar — show selected day or all
    const sidebarApps = selectedSlot
        ? appointments.filter(app => app.date && app.date.slice(0, 10) === selectedSlot)
        : appointments.sort((a, b) => a.date > b.date ? 1 : -1);

    const openModal = (dateStr) => {
        setFormData(f => ({ ...f, date: dateStr || '' }));
        setShowModal(true);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-full relative">
            {/* ── Calendar ── */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col min-h-[600px]">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">{monthLabel}</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={prevMonth} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><ChevronLeft className="w-4 h-4" /></button>
                        <button onClick={goToday}   className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition">Today</button>
                        <button onClick={nextMonth} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><ChevronRight className="w-4 h-4" /></button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden flex-1">
                    {/* Day headers */}
                    {DAYS.map(d => (
                        <div key={d} className="bg-gray-50 p-3 text-center text-sm font-bold text-gray-500 uppercase">{d}</div>
                    ))}

                    {/* Calendar cells */}
                    {getDaysInMonth().slice(0, 35).map((slot, i) => (
                        <div
                            key={i}
                            onClick={() => slot.dateStr && setSelectedSlot(slot.dateStr === selectedSlot ? null : slot.dateStr)}
                            className={`bg-white min-h-[90px] p-1.5 relative group transition-colors cursor-pointer ${
                                slot.dateStr === todayStr      ? 'bg-blue-50 ring-1 ring-inset ring-blue-200' :
                                slot.dateStr === selectedSlot  ? 'bg-indigo-50 ring-1 ring-inset ring-indigo-200' :
                                slot.date                      ? 'hover:bg-gray-50' : ''
                            }`}
                        >
                            {slot.date && (
                                <>
                                    <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                                        slot.dateStr === todayStr ? 'bg-[--color-primary] text-white' :
                                        slot.dateStr === selectedSlot ? 'bg-indigo-500 text-white' :
                                        'text-gray-700'
                                    }`}>
                                        {slot.date}
                                    </span>

                                    {/* Appointment pills */}
                                    {slot.apps.length > 0 && (
                                        <div className="mt-1 flex flex-col gap-0.5 overflow-hidden">
                                            {slot.apps.slice(0, 2).map(app => (
                                                <div key={app._id} className={`text-[9px] rounded px-1 py-0.5 font-semibold truncate ${
                                                    app.status === 'Confirmed'    ? 'bg-green-100 text-green-700' :
                                                    app.status === 'In Progress'  ? 'bg-blue-100 text-blue-700' :
                                                    app.status === 'Pending'      ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-gray-100 text-gray-500'
                                                }`}>
                                                    {app.time} {user?.role === 'patient' ? app.doctor?.name : app.patient?.name}
                                                </div>
                                            ))}
                                            {slot.apps.length > 2 && (
                                                <div className="text-[9px] text-gray-400 font-medium pl-1">+{slot.apps.length - 2} more</div>
                                            )}
                                        </div>
                                    )}

                                    {/* Quick add button (hover) */}
                                    <button
                                        onClick={(e) => { e.stopPropagation(); openModal(slot.dateStr); }}
                                        className="absolute bottom-1 right-1 w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-[--color-primary] hover:text-white transition-all"
                                    >
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Sidebar ── */}
            <div className="w-full lg:w-96 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-[650px]">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h3 className="font-bold text-gray-800">
                            {selectedSlot
                                ? new Date(selectedSlot + 'T00:00:00').toLocaleDateString('default', { weekday: 'long', day: 'numeric', month: 'long' })
                                : 'All Appointments'}
                        </h3>
                        {selectedSlot && (
                            <button onClick={() => setSelectedSlot(null)} className="text-xs text-[--color-primary] hover:underline">← Show all</button>
                        )}
                    </div>
                    <button
                        onClick={() => openModal(selectedSlot || todayStr)}
                        className="text-[--color-primary] text-sm font-bold bg-blue-50 p-2 rounded-xl hover:bg-blue-100 transition"
                        title="Add appointment"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>

                <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                    {sidebarApps.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-3">
                            <Calendar className="w-12 h-12 opacity-30" />
                            <p className="text-sm">No appointments for this day.</p>
                            <button onClick={() => openModal(selectedSlot || todayStr)} className="text-sm text-[--color-primary] font-semibold bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition">
                                + Add Schedule
                            </button>
                        </div>
                    ) : (
                        sidebarApps.map((app) => (
                            <div key={app._id} className={`rounded-xl border p-3.5 ${
                                app.status === 'Confirmed'   ? 'bg-gradient-to-br from-[--color-primary] to-blue-900 border-transparent' :
                                app.status === 'In Progress' ? 'bg-blue-50 border-blue-200' :
                                'bg-gray-50 border-gray-100'
                            }`}>
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={`font-bold text-sm ${app.status === 'Confirmed' ? 'text-white' : 'text-gray-800'}`}>{app.type}</h4>
                                    <div className="flex items-center gap-1.5">
                                        {app.mode === 'Video'
                                            ? <Video className={`w-3.5 h-3.5 ${app.status === 'Confirmed' ? 'text-blue-300' : 'text-gray-400'}`} />
                                            : <MapPin className={`w-3.5 h-3.5 ${app.status === 'Confirmed' ? 'text-blue-300' : 'text-gray-400'}`} />
                                        }
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                            app.status === 'Confirmed'   ? 'bg-green-200 text-green-800' :
                                            app.status === 'In Progress' ? 'bg-blue-200 text-blue-800' :
                                            'bg-yellow-100 text-yellow-700'
                                        }`}>{app.status}</span>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-1.5 text-xs mb-2 ${app.status === 'Confirmed' ? 'text-blue-200' : 'text-gray-500'}`}>
                                    <User className="w-3.5 h-3.5" />
                                    {user?.role === 'patient' ? app.doctor?.name : app.patient?.name}
                                </div>
                                <div className={`flex justify-between items-center text-xs ${app.status === 'Confirmed' ? 'text-blue-300' : 'text-gray-400'}`}>
                                    <span>📅 {app.date?.slice(0,10)}</span>
                                    <span>🕐 {app.time}</span>
                                    {user?.role !== 'patient' && app.status === 'Pending' && (
                                        <button
                                            onClick={() => handleStatusUpdate(app._id, 'Confirmed')}
                                            className="text-[10px] bg-green-500 text-white px-2 py-0.5 rounded-full hover:bg-green-600 transition"
                                        >
                                            Confirm
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* ── Modal ── */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
                        <button onClick={() => setShowModal(false)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-700">
                            <X className="w-5 h-5" />
                        </button>
                        <h2 className="text-xl font-bold text-gray-800 mb-5">
                            {user?.role === 'patient' ? 'Book Appointment' : 'Add Schedule'}
                        </h2>

                        <form onSubmit={handleCreateAppointment} className="space-y-4">
                            {/* Patient name — doctor only */}
                            {user?.role !== 'patient' && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Patient Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. John Smith"
                                        value={formData.patientName}
                                        onChange={e => setFormData({ ...formData, patientName: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    />
                                </div>
                            )}

                            {/* Doctor select — patient only */}
                            {user?.role === 'patient' && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Select Doctor</label>
                                    <select
                                        required
                                        value={formData.doctor}
                                        onChange={e => setFormData({ ...formData, doctor: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    >
                                        <option value="">-- Choose a Doctor --</option>
                                        {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                                    </select>
                                </div>
                            )}

                            {/* Doctor name — doctor adding schedule */}
                            {user?.role !== 'patient' && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Doctor / Specialist</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Dr. Sarah Wilson"
                                        value={formData.doctor}
                                        onChange={e => setFormData({ ...formData, doctor: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    />
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Time</label>
                                    <input
                                        type="time"
                                        required
                                        value={formData.time}
                                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    >
                                        <option>General Consultation</option>
                                        <option>Follow up</option>
                                        <option>Checkup</option>
                                        <option>Emergency</option>
                                        <option>Surgery</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Mode</label>
                                    <select
                                        value={formData.mode}
                                        onChange={e => setFormData({ ...formData, mode: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[--color-primary] outline-none"
                                    >
                                        <option>In-person</option>
                                        <option>Video</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[--color-primary] text-white font-bold py-3 rounded-xl hover:bg-blue-900 transition mt-2"
                            >
                                {user?.role === 'patient' ? 'Confirm Booking' : 'Add to Calendar'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Appointments;
