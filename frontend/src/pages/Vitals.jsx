import React, { useState, useEffect } from 'react';
import { HeartPulse, Activity, Droplet, Thermometer, AlertTriangle, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

// Generates dynamic sine wave data to simulate ECG
const generateECGData = (startIdx) => {
    const data = [];
    for(let i=0; i<50; i++) {
        const x = (startIdx + i) * 0.2;
        let y = Math.sin(x) * 10;
        if(i % 15 === 0) y += 50;
        if(i % 15 === 1) y -= 20;
        if(i % 15 === 4) y += 15;
        data.push({ time: i, value: y + 60 });
    }
    return data;
};

const patients = [
    { initials: 'RF', name: 'Robert Fox',    bed: 'ICU • Bed 3 • Male • 56 yrs',   hr: 88,  bp: '145/92', spo2: 98, temp: 37.2, status: 'alert' },
    { initials: 'AF', name: 'Albert Flores', bed: 'ICU-1 • Male • 42 yrs',           hr: 72,  bp: '120/80', spo2: 99, temp: 36.8, status: 'normal' },
    { initials: 'CF', name: 'Cody Fisher',   bed: 'ICU-2 • Male • 34 yrs',           hr: 65,  bp: '118/75', spo2: 97, temp: 36.6, status: 'normal' },
    { initials: 'BC', name: 'Bessie Cooper', bed: 'ICU-4 • Female • 61 yrs',         hr: 102, bp: '135/88', spo2: 92, temp: 38.1, status: 'warning' },
    { initials: 'EP', name: 'Eleanor Pena',  bed: 'W-A1 • Female • 29 yrs',          hr: 78,  bp: '122/82', spo2: 98, temp: 37.0, status: 'normal' },
];

const Vitals = () => {
    const [ecgData, setEcgData] = useState([]);
    const [tick, setTick] = useState(0);
    const [selectedPatient, setSelectedPatient] = useState(patients[0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTick(t => t + 1);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        setEcgData(generateECGData(tick));
    }, [tick]);

    const getBPColor = (p) => {
        if (p.status === 'alert') return 'text-red-400';
        if (p.status === 'warning') return 'text-yellow-400';
        return 'text-white';
    };

    const getBPBorder = (p) => {
        if (p.status === 'alert') return 'border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)] relative overflow-hidden';
        return 'border border-gray-700/50';
    };

    return (
        <div className="space-y-6">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Live Vitals Monitor</h1>
                    <p className="text-sm text-gray-500">Real-time patient telemetry and telemetry alerts.</p>
                </div>
                <div className="flex gap-2 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                    <button className="px-4 py-2 text-sm font-medium bg-[--color-primary] text-white rounded-lg shadow-sm">All Rooms</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-800 transition">ICU</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-800 transition">Ward A</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Live Patient Station - Focus (dynamic) */}
                <div className="bg-gray-900 rounded-3xl p-6 shadow-2xl border border-gray-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[--color-secondary] opacity-10 blur-3xl rounded-full"></div>
                    
                    <div className="flex justify-between items-center mb-6 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center text-white font-bold">
                                    {selectedPatient.initials}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse"></div>
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">{selectedPatient.name}</h3>
                                <p className="text-gray-400 text-xs">{selectedPatient.bed}</p>
                            </div>
                        </div>
                        {selectedPatient.status === 'alert' ? (
                            <div className="bg-red-500/20 text-red-500 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-2 border border-red-500/30">
                                <AlertTriangle className="w-4 h-4 animate-pulse" /> Alert Active
                            </div>
                        ) : selectedPatient.status === 'warning' ? (
                            <div className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-2 border border-yellow-500/30">
                                <AlertTriangle className="w-4 h-4" /> Warning
                            </div>
                        ) : (
                            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-2 border border-green-500/30">
                                ● Normal
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                        <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 border border-gray-700/50">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-gray-400 text-sm font-medium">Heart Rate</span>
                                <HeartPulse className="w-5 h-5 text-green-400" />
                            </div>
                            <div className="flex items-end gap-2">
                                <span className={`text-4xl font-bold ${selectedPatient.hr > 100 ? 'text-yellow-400' : 'text-white'}`}>{selectedPatient.hr}</span>
                                <span className="text-gray-500 text-sm pb-1">bpm</span>
                            </div>
                        </div>
                        <div className={`bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 ${getBPBorder(selectedPatient)}`}>
                            {selectedPatient.status === 'alert' && (
                                <div className="absolute top-0 right-0 w-full h-full bg-red-500/5 animate-pulse"></div>
                            )}
                            <div className="flex justify-between items-start mb-2 relative z-10">
                                <span className="text-gray-400 text-sm font-medium">BP</span>
                                <Activity className={`w-5 h-5 ${selectedPatient.status === 'alert' ? 'text-red-400' : 'text-blue-400'}`} />
                            </div>
                            <div className="flex items-end gap-2 relative z-10">
                                <span className={`text-4xl font-bold ${getBPColor(selectedPatient)}`}>
                                    {selectedPatient.bp.split('/')[0]}
                                    <span className="text-2xl opacity-70">/{selectedPatient.bp.split('/')[1]}</span>
                                </span>
                                <span className="text-gray-500 text-sm pb-1">mmHg</span>
                            </div>
                        </div>
                        <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 border border-gray-700/50">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-gray-400 text-sm font-medium">SpO2</span>
                                <Droplet className="w-5 h-5 text-blue-400" />
                            </div>
                            <div className="flex items-end gap-2">
                                <span className={`text-4xl font-bold ${selectedPatient.spo2 < 95 ? 'text-yellow-400' : 'text-white'}`}>{selectedPatient.spo2}</span>
                                <span className="text-gray-500 text-sm pb-1">%</span>
                            </div>
                        </div>
                        <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 border border-gray-700/50">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-gray-400 text-sm font-medium">Temp</span>
                                <Thermometer className="w-5 h-5 text-yellow-400" />
                            </div>
                            <div className="flex items-end gap-2">
                                <span className={`text-4xl font-bold ${selectedPatient.temp > 38 ? 'text-orange-400' : 'text-white'}`}>{selectedPatient.temp}</span>
                                <span className="text-gray-500 text-sm pb-1">°C</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-40 w-full bg-black/30 rounded-2xl overflow-hidden p-2 border border-gray-800 relative">
                        <div className="absolute top-2 left-4 z-10 text-green-400 text-xs font-bold font-mono">ECG LEAD II</div>
                        <ResponsiveContainer>
                            <LineChart data={ecgData}>
                                <Line type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={2} dot={false} isAnimationActive={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                 {/* Compact Stations List */}
                <div className="space-y-4">
                    {patients.map((p, i) => (
                        <div
                            key={i}
                            onClick={() => setSelectedPatient(p)}
                            className={`bg-white rounded-2xl p-4 shadow-sm border flex items-center justify-between group cursor-pointer transition-all ${
                                selectedPatient.name === p.name
                                    ? 'border-[--color-primary] shadow-md ring-1 ring-[--color-primary]/20'
                                    : 'border-gray-100 hover:border-[--color-primary]'
                            }`}
                        >
                            <div className="flex items-center gap-3 w-1/3">
                                <div className={`w-2 h-10 rounded-full ${
                                    p.status === 'normal' ? 'bg-green-500' :
                                    p.status === 'warning' ? 'bg-yellow-500' :
                                    'bg-red-500'
                                }`}></div>
                                <div>
                                    <h4 className="font-bold text-gray-800">{p.name}</h4>
                                    <p className="text-xs text-gray-500">{p.bed.split('•')[0].trim()}</p>
                                </div>
                            </div>
                            
                            <div className="flex justify-between flex-1 px-4 gap-4">
                                <div className="text-center">
                                    <p className="text-xs text-gray-400 mb-1">HR</p>
                                    <p className={`font-bold ${p.hr > 100 ? 'text-red-500' : 'text-gray-800'}`}>{p.hr}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-gray-400 mb-1">BP</p>
                                    <p className="font-bold text-gray-800">{p.bp}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-gray-400 mb-1">SpO2</p>
                                    <p className={`font-bold ${p.spo2 < 95 ? 'text-yellow-500' : 'text-gray-800'}`}>{p.spo2}%</p>
                                </div>
                            </div>
                            
                            <div className="w-8 flex justify-end">
                                <ChevronRight className={`w-5 h-5 transition-colors ${selectedPatient.name === p.name ? 'text-[--color-primary]' : 'text-gray-300 group-hover:text-[--color-primary]'}`} />
                            </div>
                        </div>
                    ))}
                    
                    <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-medium hover:border-[--color-primary] hover:text-[--color-primary] transition-colors text-sm">
                        + Add Monitoring Hub
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Vitals;
