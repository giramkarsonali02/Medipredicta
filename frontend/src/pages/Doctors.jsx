import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, Phone, Mail, MapPin } from 'lucide-react';

const mockDoctors = [
    { id: 1, name: 'Dr. Sarah Jenkins', spec: 'Cardiologist', dept: 'Cardiology', rating: 4.9, patients: '1.2k', img: 'SJ' },
    { id: 2, name: 'Dr. Michael Chen', spec: 'Neurologist', dept: 'Neurology', rating: 4.8, patients: '950', img: 'MC' },
    { id: 3, name: 'Dr. Emily Carter', spec: 'Pediatrician', dept: 'Pediatrics', rating: 4.7, patients: '2.1k', img: 'EC' },
    { id: 4, name: 'Dr. James Wilson', spec: 'Orthopedic Surgeon', dept: 'Orthopedics', rating: 4.9, patients: '800', img: 'JW' },
    { id: 5, name: 'Dr. Olivia Martinez', spec: 'Dermatologist', dept: 'Dermatology', rating: 4.6, patients: '1.5k', img: 'OM' },
    { id: 6, name: 'Dr. Robert Fox', spec: 'General Surgeon', dept: 'Surgery', rating: 4.8, patients: '1.1k', img: 'RF' },
];

const Doctors = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Doctor Directory</h1>
                    <p className="text-sm text-gray-500">Manage medical staff and view profiles.</p>
                </div>
                <button className="bg-[--color-primary] hover:bg-blue-900 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-blue-900/20">
                    + Add Doctor
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[--color-primary]" />
                    <input 
                        type="text" 
                        placeholder="Search doctors by name, specialization, or department..." 
                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all text-sm shadow-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition shadow-sm">
                    <Filter className="w-4 h-4" /> Filter
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockDoctors.map((doc) => (
                    <div key={doc.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 text-[--color-primary] flex items-center justify-center font-bold text-2xl shadow-inner border border-blue-100">
                                {doc.img}
                            </div>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 text-xs font-bold rounded-full border border-blue-100">
                                {doc.dept}
                            </span>
                        </div>
                        
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-gray-800 group-hover:text-[--color-primary] transition-colors">{doc.name}</h3>
                            <p className="text-sm text-[--color-secondary] font-medium">{doc.spec}</p>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center gap-1.5 bg-yellow-50 px-2 py-1 rounded-lg">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="text-sm font-bold text-yellow-700">{doc.rating}</span>
                            </div>
                            <div className="text-sm text-gray-500 font-medium pb-px">
                                {doc.patients} Patients
                            </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-auto">
                            <div className="flex gap-2">
                                <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[--color-primary] hover:text-white transition-colors">
                                    <Phone className="w-4 h-4" />
                                </button>
                                <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[--color-primary] hover:text-white transition-colors">
                                    <Mail className="w-4 h-4" />
                                </button>
                            </div>
                            <button 
                                onClick={() => navigate(`/doctor/${doc.id}`, { state: { doctor: doc } })}
                                className="text-sm font-medium text-[--color-primary] hover:underline"
                            >
                                View Profile
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Doctors;
