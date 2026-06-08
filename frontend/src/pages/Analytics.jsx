import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar } from 'lucide-react';

const mockRevenueData = [
  { month: 'Jan', revenue: 45, expenses: 30 },
  { month: 'Feb', revenue: 52, expenses: 32 },
  { month: 'Mar', revenue: 48, expenses: 35 },
  { month: 'Apr', revenue: 61, expenses: 38 },
  { month: 'May', revenue: 59, expenses: 40 },
  { month: 'Jun', revenue: 65, expenses: 42 },
];

const mockDeptPerformance = [
  { name: 'Cardio', patients: 320, efficiency: 85 },
  { name: 'Neuro', patients: 210, efficiency: 78 },
  { name: 'Ortho', patients: 280, efficiency: 82 },
  { name: 'Peds', patients: 450, efficiency: 92 },
  { name: 'Onco', patients: 150, efficiency: 70 },
];

const mockCasesDistribution = [
  { name: 'Routine Checkup', value: 400 },
  { name: 'Emergency', value: 300 },
  { name: 'Surgery', value: 300 },
  { name: 'Consultation', value: 200 },
];

const COLORS = ['#0f3460', '#1a9e75', '#3b82f6', '#f59e0b', '#ef4444'];

const Analytics = () => {
    const [timeFilter, setTimeFilter] = useState('monthly');

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Department Analytics</h1>
                    <p className="text-sm text-gray-500">Comprehensive hospital performance metrics.</p>
                </div>
                <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                    {['daily', 'weekly', 'monthly'].map(t => (
                        <button 
                            key={t}
                            onClick={() => setTimeFilter(t)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-colors ${timeFilter === t ? 'bg-[--color-primary] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue & Expenses Trend */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="mb-6">
                        <h3 className="font-bold text-gray-800">Financial Overview</h3>
                        <p className="text-xs text-gray-500">Revenue vs operating expenses (in $10k)</p>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer>
                            <LineChart data={mockRevenueData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '20px'}} />
                                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="var(--color-primary)" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                                <Line type="monotone" dataKey="expenses" name="Expenses" stroke="var(--color-secondary)" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                 {/* Department Performance */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="mb-6">
                        <h3 className="font-bold text-gray-800">Department Performance</h3>
                        <p className="text-xs text-gray-500">Patient load vs operational efficiency</p>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer>
                            <BarChart data={mockDeptPerformance}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '20px'}} />
                                <Bar yAxisId="left" dataKey="patients" name="Patient Load" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                <Bar yAxisId="right" dataKey="efficiency" name="Efficiency (%)" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Case Distribution */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="mb-2">
                        <h3 className="font-bold text-gray-800">Case Distribution</h3>
                        <p className="text-xs text-gray-500">Categorization of hospital visits</p>
                    </div>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={mockCasesDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {mockCasesDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} border="none" />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                            <span className="text-3xl font-bold text-gray-800">1.2k</span>
                            <br/>
                            <span className="text-xs text-gray-500">Total Cases</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                        {mockCasesDistribution.map((entry, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                                <span className="text-sm font-medium text-gray-700">{entry.name} <span className="text-gray-400 font-normal">({entry.value})</span></span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Target vs Achievement Widget */}
                <div className="bg-gradient-to-br from-[--color-primary] to-blue-900 p-6 rounded-2xl shadow-lg text-white flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-xl"></div>
                    <h3 className="font-bold text-xl mb-6 relative z-10">Monthly Goals Achievement</h3>
                    
                    <div className="space-y-6 relative z-10">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-blue-100">Patient Recovery Rate</span>
                                <span className="font-bold">92%</span>
                            </div>
                            <div className="w-full bg-blue-950 rounded-full h-2">
                                <div className="bg-green-400 h-2 rounded-full w-[92%] shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-blue-100">Bed Occupancy Management</span>
                                <span className="font-bold">78%</span>
                            </div>
                            <div className="w-full bg-blue-950 rounded-full h-2">
                                <div className="bg-blue-400 h-2 rounded-full w-[78%]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-blue-100">Average Wait Time Goal</span>
                                <span className="font-bold">85%</span>
                            </div>
                            <div className="w-full bg-blue-950 rounded-full h-2">
                                <div className="bg-orange-400 h-2 rounded-full w-[85%]"></div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Analytics;
