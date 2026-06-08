import React from 'react';
import { BrainCircuit, Activity, AlertTriangle, ArrowRight, Zap, RefreshCcw } from 'lucide-react';

const AiPredictor = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-[--color-primary] to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
                        <BrainCircuit className="text-[--color-primary]" /> Medipredicta AI
                    </h1>
                    <p className="text-sm text-gray-500">Advanced predictive health analytics & risk scoring.</p>
                </div>
                <button className="flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-medium border border-purple-100 hover:bg-purple-100 transition">
                    <RefreshCcw className="w-4 h-4" /> Sync Latest Data
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Readmission Risk Panel */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-red-50 to-transparent opacity-50"></div>
                    
                    <div>
                        <div className="flex items-center justify-between mb-8 relative z-10">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">High Risk: Readmission Alert</h2>
                                <p className="text-sm text-red-500 font-medium flex items-center gap-1 mt-1">
                                    <AlertTriangle className="w-4 h-4" /> 72-Hour Critical Window
                                </p>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-red-100 flex items-center justify-center relative">
                                <svg className="absolute w-full h-full -rotate-90">
                                    <circle cx="28" cy="28" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-red-100" />
                                    <circle cx="28" cy="28" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="175" strokeDashoffset="40" className="text-red-500 transition-all duration-1000 ease-in-out" />
                                </svg>
                                <span className="font-bold text-red-600">78%</span>
                            </div>
                        </div>

                        <div className="mb-6 relative z-10">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-bold text-gray-700">Patient: James Mango (#1025)</span>
                                <span className="font-medium text-gray-500">Diagnostic Confidence: <span className="text-gray-800 text-sm">High</span></span>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                AI analysis of the patient's recent vitals (post-cardiac arrest), specifically irregular heart rate variability and slight elevation in troponin levels, strongly indicates a 78% probability of secondary cardiac event requiring ICU readmission within 72 hours.
                            </p>
                        </div>
                    </div>

                    <div className="bg-red-50/50 rounded-xl p-4 border border-red-100 relative z-10">
                        <h4 className="text-sm font-bold text-red-800 flex items-center gap-2 mb-3">
                            <Zap className="w-4 h-4" /> AI Recommendations
                        </h4>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-sm text-red-700">
                                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0" /> Monitor troponin continuously for the next 12 hours.
                            </li>
                            <li className="flex items-start gap-2 text-sm text-red-700">
                                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0" /> Prepare standby critical care unit.
                            </li>
                            <li className="flex items-start gap-2 text-sm text-red-700">
                                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0" /> Review automated medication dosage adjustment suggestions.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Disease Probability List */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
                    <h3 className="font-bold text-gray-800 mb-6">Population Disease Predictor</h3>
                    
                    <div className="space-y-5 flex-1 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-gray-100 via-gray-200 to-transparent"></div>
                        
                        {[
                            { disease: 'Respiratory Infections', prob: 65, trend: '+15%', color: 'from-orange-400 to-red-400', risk: 'High' },
                            { disease: 'Seasonal Allergies', prob: 45, trend: '+5%', color: 'from-yellow-400 to-orange-400', risk: 'Medium' },
                            { disease: 'Dengue Outbreak', prob: 20, trend: '-2%', color: 'from-blue-400 to-[--color-primary]', risk: 'Low' },
                            { disease: 'Type 2 Diabetes', prob: 55, trend: '+1%', color: 'from-purple-400 to-purple-600', risk: 'Medium' },
                        ].map((item, i) => (
                            <div key={i} className="relative pl-6">
                                <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-200 ring-4 ring-white"></div>
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="text-sm font-bold text-gray-800">{item.disease}</h4>
                                    <span className="text-xs font-bold text-gray-500">{item.prob}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1.5">
                                    <div className={`h-1.5 rounded-full bg-gradient-to-r ${item.color}`} style={{width: `${item.prob}%`}}></div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                        item.risk === 'High' ? 'bg-red-100 text-red-700' :
                                        item.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-green-100 text-green-700'
                                    }`}>{item.risk} Risk</span>
                                    <span className={`text-[10px] font-medium ${item.trend.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{item.trend} in next 30 days</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Smart Insights Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: "Staff Optimization", desc: "Predicted 20% surge in pediatric ward this weekend. Suggest reallocating 3 nurses from ortho dept.", type: "Operational" },
                    { title: "Equipment Maintenance", desc: "MRI Machine #2 showing anomalous vibration patterns. Predictive maintenance required in 48 hrs.", type: "Asset" },
                    { title: "Supply Chain", desc: "Based on current admission trends, ICU drug inventory will deplete faster than scheduled restock.", type: "Inventory" },
                ].map((insight, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-3">
                             <div className="p-2 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
                                <BrainCircuit className="w-5 h-5 text-purple-600" />
                            </div>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">{insight.type}</span>
                        </div>
                        <h4 className="font-bold text-gray-800 mb-2">{insight.title}</h4>
                        <p className="text-sm text-gray-500">{insight.desc}</p>
                    </div>
                ))}
             </div>
        </div>
    );
};

export default AiPredictor;
