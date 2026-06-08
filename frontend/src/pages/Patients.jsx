import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, ChevronDown } from 'lucide-react';

const mockPatients = [
  { id: '1024', name: 'Alena Donin', age: 28, gender: 'F', disease: 'Hypertension', risk: 'Medium', status: 'Stable', date: 'Oct 24, 2026' },
  { id: '1025', name: 'James Mango', age: 45, gender: 'M', disease: 'Cardiac Arrest', risk: 'High', status: 'Critical', date: 'Oct 25, 2026' },
  { id: '1026', name: 'Zainab Bator', age: 34, gender: 'F', disease: 'Diabetes', risk: 'Low', status: 'Stable', date: 'Oct 26, 2026' },
  { id: '1027', name: 'Maren Dorwart', age: 52, gender: 'M', disease: 'Asthma', risk: 'Medium', status: 'Stable', date: 'Oct 26, 2026' },
  { id: '1028', name: 'Terry Franci', age: 61, gender: 'M', disease: 'Pneumonia', risk: 'High', status: 'Critical', date: 'Oct 27, 2026' },
  { id: '1029', name: 'Lydia Kenter', age: 24, gender: 'F', disease: 'Anemia', risk: 'Low', status: 'Stable', date: 'Oct 28, 2026' },
];

const Patients = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const riskColors = {
        Low: 'bg-green-100 text-green-700',
        Medium: 'bg-yellow-100 text-yellow-700',
        High: 'bg-red-100 text-red-700'
    };

    const statusColors = {
        Stable: 'text-green-500 bg-green-50 px-2 py-1 rounded-md text-xs border border-green-200',
        Critical: 'text-red-500 bg-red-50 px-2 py-1 rounded-md text-xs border border-red-200',
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Patient Registry</h1>
                    <p className="text-sm text-gray-500">Manage and view all registered patients.</p>
                </div>
                <button className="bg-[--color-primary] hover:bg-blue-900 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-blue-900/20">
                    + Add New Patient
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
                    <div className="relative w-full max-w-md group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[--color-primary]" />
                        <input 
                            type="text" 
                            placeholder="Search by name, ID, or disease..." 
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                            <Filter className="w-4 h-4" /> Filters
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                            Risk Level <ChevronDown className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-sm text-gray-500 sticky top-0">
                                <th className="px-6 py-4 font-medium">Patient Details</th>
                                <th className="px-6 py-4 font-medium">ID / Age</th>
                                <th className="px-6 py-4 font-medium">Primary Disease</th>
                                <th className="px-6 py-4 font-medium">Risk Score</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {mockPatients.map((patient, index) => (
                                <tr key={index} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[--color-primary] to-blue-400 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:shadow-md transition">
                                                {patient.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">{patient.name}</p>
                                                <p className="text-xs text-gray-500">Reg: {patient.date}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-gray-800">#{patient.id}</p>
                                        <p className="text-xs text-gray-500">{patient.age} yrs, {patient.gender}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-gray-800 font-medium">{patient.disease}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${riskColors[patient.risk]}`}>
                                            {patient.risk} Risk
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`font-semibold ${statusColors[patient.status]}`}>
                                            {patient.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-400 hover:text-[--color-primary] transition-colors p-2 rounded-full hover:bg-gray-100">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <p>Showing 1 to 6 of 1,482 entries</p>
                    <div className="flex gap-1 border border-gray-200 rounded-lg overflow-hidden">
                        <button className="px-3 py-1 bg-white hover:bg-gray-50 border-r border-gray-200 transition">Prev</button>
                        <button className="px-3 py-1 bg-[--color-primary] text-white">1</button>
                        <button className="px-3 py-1 bg-white hover:bg-gray-50 border-x border-gray-200 transition">2</button>
                        <button className="px-3 py-1 bg-white hover:bg-gray-50 border-r border-gray-200 transition">3</button>
                        <button className="px-3 py-1 bg-white hover:bg-gray-50 transition">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Patients;
