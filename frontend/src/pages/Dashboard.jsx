import React, { useState, useEffect, useContext } from 'react';
import { Activity, Users, AlertCircle, Clock, BrainCircuit, ChevronRight, BadgeDollarSign } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const mockAdmissionsData = [
    { name: 'Mon', admissions: 12 },
    { name: 'Tue', admissions: 19 },
    { name: 'Wed', admissions: 15 },
    { name: 'Thu', admissions: 22 },
    { name: 'Fri', admissions: 28 },
    { name: 'Sat', admissions: 14 },
    { name: 'Sun', admissions: 10 },
];

const mockDeptLoad = [
    { name: 'Cardiology', load: 85, fill: '#ef4444' },
    { name: 'Neurology', load: 60, fill: '#3b82f6' },
    { name: 'Pediatrics', load: 45, fill: '#10b981' },
    { name: 'Orthopedics', load: 30, fill: '#f59e0b' },
];

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [payments, setPayments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/appointments', {
                    headers: { 'Authorization': `Bearer ${user.token}` }
                });
                const data = await res.json();
                if (res.ok) setAppointments(data);
            } catch (error) {
                console.error('Error fetching dashboard appointments', error);
            }
        };
        if (user) {
            fetchAppointments();
            // Fetch doctor payments for revenue
            fetch('http://localhost:5000/api/payments/doctor', {
                headers: { 'Authorization': `Bearer ${user.token}` }
            }).then(r => r.ok ? r.json() : []).then(d => {
                if (d.length === 0) {
                    setPayments([
                        { _id: 'mock_pay_1', amount: 1500, status: 'Paid', method: 'Card', createdAt: new Date().toISOString(), patient: { name: 'Eleanor Pena' }, appointment: { type: 'Specialist Consultation' } },
                        { _id: 'mock_pay_2', amount: 1000, status: 'Paid', method: 'UPI', createdAt: new Date().toISOString(), patient: { name: 'John Doe' }, appointment: { type: 'Routine Checkup' } },
                        { _id: 'mock_pay_3', amount: 2000, status: 'Paid', method: 'Cash', createdAt: new Date(Date.now() - 86400000).toISOString(), patient: { name: 'Jane Smith' }, appointment: { type: 'Follow-up' } },
                    ]);
                } else {
                    setPayments(d);
                }
            }).catch(() => {});
        }
    }, [user]);

    // Derived statistics
    const todayStr = new Date().toDateString();
    const todaysAppointments = appointments.filter(app => new Date(app.date).toDateString() === todayStr);
    const todayRevenue = payments
        .filter(p => p.status === 'Paid' && new Date(p.createdAt).toDateString() === todayStr)
        .reduce((s, p) => s + p.amount, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Hospital Overview</h1>
                    <p className="text-sm text-gray-500">Welcome back, Dr. {user?.name.split(' ')[1] || user?.name}</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                        <Clock className="w-4 h-4" /> Last 24 Hours
                    </button>
                    <button className="flex items-center gap-2 bg-[--color-primary] hover:bg-blue-900 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-blue-900/20">
                        Generate Report <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Live KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                    { title: 'Total Patients', value: '1,482', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
                    { title: 'Active Cases', value: '342', icon: Activity, color: 'text-green-600', bg: 'bg-green-50', trend: '-2%' },
                    { title: 'Critical Alerts', value: '18', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', trend: '+5%', pulse: true },
                    { title: "Today's Appointments", value: todaysAppointments.length.toString(), icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'Live' },
                    { title: "Today's Revenue", value: `₹${todayRevenue.toLocaleString('en-IN')}`, icon: BadgeDollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'Live' },
                ].map((kpi, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="flex justify-between items-start z-10 relative">
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">{kpi.title}</p>
                                <h3 className="text-3xl font-bold text-gray-800">{kpi.value}</h3>
                            </div>
                            <div className={`p-3 rounded-xl ${kpi.bg} ${kpi.color}`}>
                                <kpi.icon className={`w-6 h-6 ${kpi.pulse ? 'animate-pulse' : ''}`} />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm z-10 relative">
                            <span className={`font-medium ${kpi.trend === 'Live' ? 'text-purple-500' : kpi.trend.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>
                                {kpi.trend}
                            </span>
                            {kpi.trend !== 'Live' && <span className="text-gray-400">vs last week</span>}
                        </div>
                        <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full ${kpi.bg} opacity-50 group-hover:scale-150 transition-transform duration-500 ease-in-out`}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 7-Day Admission Trend Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-800">Admission Trends</h3>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-[--color-primary]"></span>
                            <span className="text-sm text-gray-500">Admissions</span>
                        </div>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer>
                            <AreaChart data={mockAdmissionsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="admissions" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorAdmissions)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Forecast Badges & Critical Alerts Panel */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-900 to-[--color-primary] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-xl"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[--color-secondary] opacity-20 rounded-full -ml-8 -mb-8 blur-lg"></div>
                        <h3 className="font-bold flex items-center gap-2 mb-4 relative z-10">
                            <BrainCircuit className="w-5 h-5 text-blue-300" /> AI Insights Forecast
                        </h3>
                        <div className="space-y-4 relative z-10">
                            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20">
                                <p className="text-xs text-blue-200 mb-1">Expected Inflow (Next 24h)</p>
                                <div className="flex items-end gap-2">
                                    <span className="text-2xl font-bold">142</span>
                                    <span className="text-sm text-green-300">Patients</span>
                                </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20">
                                <p className="text-xs text-blue-200 mb-1">High Risk Predictability</p>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                                        <div className="h-full bg-red-400 w-3/4 rounded-full"></div>
                                    </div>
                                    <span className="text-sm font-bold text-red-300">75%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
                        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
                            <AlertCircle className="w-5 h-5 text-red-500" /> Critical Alerts
                        </h3>
                        <div className="space-y-3">
                            {[
                                { patient: 'Robert Fox', room: 'ICU-3', issue: 'Unstable Vitals', time: '2m ago' },
                                { patient: 'Cody Fisher', room: 'ER-1', issue: 'Heart Rate Spike', time: '14m ago' },
                                { patient: 'Bessie Cooper', room: 'W-4A', issue: 'Missed Medication', time: '1h ago' }
                            ].map((alert, i) => (
                                <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-red-50 border border-red-100 hover:bg-red-100 transition-colors cursor-pointer">
                                    <div>
                                        <p className="text-sm font-bold text-gray-800">{alert.patient}</p>
                                        <p className="text-xs text-red-600 font-medium">{alert.issue} • Room {alert.room}</p>
                                    </div>
                                    <span className="text-xs text-gray-500">{alert.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Department Load Bars */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Department Load Map</h3>
                     <div className="h-64 w-full">
                        <ResponsiveContainer>
                            <BarChart data={mockDeptLoad} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontWeight: 500}} width={100} />
                                <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}/>
                                <Bar dataKey="load" radius={[0, 4, 4, 0]} barSize={20}>
                                    {mockDeptLoad.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Patient Queue List */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-800">Live Appointment Queue</h3>
                        <button onClick={() => navigate('/appointments')} className="text-[--color-primary] text-sm font-medium hover:underline">View Calendar</button>
                    </div>
                    <div className="space-y-4">
                        {todaysAppointments.length === 0 ? (
                            <p className="text-center text-gray-500 py-10">No appointments scheduled for today.</p>
                        ) : (
                            todaysAppointments.map((app, i) => (
                                <div key={app._id || i} className="flex items-center gap-4 group cursor-pointer border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-sm font-bold text-[--color-primary] border border-blue-100 group-hover:bg-[--color-primary] group-hover:text-white transition-colors">
                                        {app.patient?.name ? app.patient.name.substring(0, 2).toUpperCase() : 'PT'}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-gray-800">{app.patient?.name || 'Unknown Patient'}</h4>
                                        <p className="text-xs text-gray-500">{app.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                                            app.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                                            app.status === 'In Progress' ? 'bg-purple-100 text-purple-700' :
                                            app.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                            'bg-gray-100 text-gray-700'
                                        }`}>
                                            {app.status}
                                        </span>
                                        <p className="text-xs font-medium text-gray-500 mt-1">{app.time}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Recent Payments Panel */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <BadgeDollarSign className="w-5 h-5 text-emerald-500" /> Recent Payments
                    </h3>
                    <button onClick={() => navigate('/doctor-payments')} className="text-[--color-primary] text-sm font-medium hover:underline">View All</button>
                </div>
                <div className="space-y-3">
                    {payments.length === 0 ? (
                        <p className="text-center text-gray-500 py-8 text-sm">No payments received yet.</p>
                    ) : (
                        payments.slice(0, 4).map((p, i) => (
                            <div key={p._id || i} className="flex items-center gap-4 border-b border-gray-50 pb-3 last:border-0">
                                <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-xs font-bold text-emerald-700 shrink-0">
                                    {p.patient?.name?.substring(0, 2).toUpperCase() || 'PT'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-gray-800 truncate">{p.patient?.name || 'Patient'}</p>
                                    <p className="text-xs text-gray-400">{p.appointment?.type || 'Consultation'} · {p.method}</p>
                                </div>
                                <span className="text-sm font-black text-emerald-600">₹{Number(p.amount).toLocaleString('en-IN')}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
