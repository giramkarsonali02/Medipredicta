import React, { useState } from 'react';
import { CheckCircle2, User, FileText, Phone, ShieldCheck } from 'lucide-react';

const RegisterPatient = () => {
    const [step, setStep] = useState(1);

    const steps = [
        { id: 1, title: 'Personal Info', icon: User },
        { id: 2, title: 'Medical History', icon: FileText },
        { id: 3, title: 'Emergency Contact', icon: Phone },
        { id: 4, title: 'Insurance Details', icon: ShieldCheck },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Patient Registration</h1>
                <p className="text-sm text-gray-500">Fill in the modules below to register a new patient.</p>
            </div>

            {/* Stepper */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 rounded-full z-0"></div>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[--color-secondary] rounded-full z-0 transition-all duration-500" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}></div>
                    
                    {steps.map((s) => (
                        <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-all duration-300 ${
                                step >= s.id ? 'bg-[--color-secondary] text-white' : 'bg-gray-100 text-gray-400'
                            }`}>
                                {step > s.id ? <CheckCircle2 className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                            </div>
                            <span className={`text-xs font-bold hidden sm:block ${step >= s.id ? 'text-gray-800' : 'text-gray-400'}`}>{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <form className="space-y-6">
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="text-lg font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">Personal Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2 relative group">
                                    <label className="text-sm font-medium text-gray-700">First Name</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all peer" placeholder="Enter first name" />
                                </div>
                                <div className="space-y-2 relative group">
                                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all peer" placeholder="Enter last name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                                    <input type="date" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Gender</label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all">
                                        <option>Select Gender</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all" placeholder="patient@example.com" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                             <h2 className="text-lg font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">Medical History</h2>
                             <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Pre-existing Conditions</label>
                                    <textarea rows="3" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all" placeholder="List any known conditions (e.g., Diabetes, Hypertension)"></textarea>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Allergies</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all" placeholder="e.g., Penicillin, Peanuts" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Blood Group</label>
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all">
                                            <option>Select</option>
                                            <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                                            <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Current Medications</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all" placeholder="Ongoing prescriptions" />
                                    </div>
                                </div>
                             </div>
                        </div>
                    )}
                    
                    {step > 2 && (
                         <div className="animate-in fade-in slide-in-from-right-4 duration-500 h-64 flex flex-col items-center justify-center text-center">
                            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mb-4">
                                <ShieldCheck className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Placeholder for Step {step}</h3>
                            <p className="text-gray-500 max-w-md">The remaining steps for Emergency Contact and Insurance details will follow the same beautiful UI pattern.</p>
                         </div>
                    )}

                    <div className="pt-6 mt-6 border-t border-gray-100 flex justify-between">
                        <button 
                            type="button" 
                            disabled={step === 1}
                            onClick={() => setStep(s => Math.max(1, s - 1))}
                            className={`px-6 py-3 rounded-xl font-medium transition-colors ${step === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            Back
                        </button>
                        
                        {step < steps.length ? (
                            <button 
                                type="button" 
                                onClick={() => setStep(s => Math.min(steps.length, s + 1))}
                                className="bg-[--color-primary] hover:bg-blue-900 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-blue-900/20"
                            >
                                Continue to Next Step
                            </button>
                        ) : (
                            <button 
                                type="button" 
                                className="bg-[--color-secondary] hover:bg-green-700 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-green-900/20 flex items-center gap-2"
                            >
                                <CheckCircle2 className="w-5 h-5"/> Complete Registration
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterPatient;
