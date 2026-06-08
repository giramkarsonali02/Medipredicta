import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Star, MapPin, Phone, Mail, Clock, Calendar as CalendarIcon, ArrowLeft, ShieldCheck, Award, User } from 'lucide-react';

const DoctorProfile = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();

    // The doctor object is pulled from the router state. If the user hits this URL directly, we should ideally fetch it.
    // For now, if undefined, we can show a placeholder or a not found state.
    const doctor = state?.doctor;

    if (!doctor) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">Doctor Not Found</h2>
                <p className="text-gray-500 text-center">We couldn't load the profile for ID: {id}. Please return to the directory and try again.</p>
                <button onClick={() => navigate('/doctors')} className="mt-4 px-6 py-2 bg-[--color-primary] text-white rounded-lg hover:bg-blue-900 transition font-medium">
                    Back to Directory
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <button 
                onClick={() => navigate('/doctors')}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[--color-primary] transition-colors"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Directory
            </button>

            {/* Profile Header Card */}
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[--color-secondary] opacity-5 blur-3xl rounded-full pointer-events-none"></div>
                
                <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-3xl bg-gradient-to-br from-[--color-primary] to-blue-800 text-white flex items-center justify-center font-bold text-5xl shadow-xl shadow-blue-900/20 relative z-10">
                    {doctor.img}
                </div>
                
                <div className="flex-1 w-full relative z-10">
                    <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4 mb-4">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
                                <ShieldCheck className="text-green-500 w-6 h-6" />
                            </div>
                            <p className="text-lg text-[--color-secondary] font-medium">{doctor.spec}</p>
                        </div>
                        <button 
                            onClick={() => navigate('/appointments')}
                            className="bg-[--color-primary] hover:bg-blue-900 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-900/20 w-full md:w-auto"
                        >
                            Book Appointment
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-6">
                        <div className="flex items-center gap-2">
                            <MapPin className="text-gray-400 w-4 h-4" />
                            <span>City General Hospital, Wing B</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Award className="text-gray-400 w-4 h-4" />
                            <span>15+ Years Experience</span>
                        </div>
                    </div>

                    <div className="flex gap-4 border-t border-gray-100 pt-6">
                        <div className="bg-blue-50 text-[--color-primary] px-4 py-2 rounded-xl flex items-center gap-2 flex-1 justify-center border border-blue-100/50">
                            <Star className="w-5 h-5 fill-current text-yellow-500" />
                            <div>
                                <div className="font-bold text-lg leading-none">{doctor.rating}</div>
                                <div className="text-[10px] uppercase tracking-wider font-semibold opacity-70">Rating</div>
                            </div>
                        </div>
                        <div className="bg-blue-50 text-[--color-primary] px-4 py-2 rounded-xl flex items-center gap-2 flex-1 justify-center border border-blue-100/50">
                            <User className="w-5 h-5 opacity-70" />
                            <div>
                                <div className="font-bold text-lg leading-none">{doctor.patients}</div>
                                <div className="text-[10px] uppercase tracking-wider font-semibold opacity-70">Patients</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* About Section */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">About {doctor.name.split(' ')[1] || 'Doctor'}</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            {doctor.name} is a highly respected {doctor.spec.toLowerCase()} specializing in advanced treatments and compassionate patient care. With a history of accurate diagnostics and successful outcomes, they ensure that every patient receives personalized care tailored to their unique medical profile.
                        </p>
                        
                        <h3 className="font-bold text-gray-800 mb-3">Specializations & Focus</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {['Diagnostic Assessment', 'Surgical Procedures', 'Post-Op Care', 'Preventative Medicine'].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[--color-secondary]"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    {/* Contact Info */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">Contact Information</h2>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex flex-shrink-0 items-center justify-center text-[--color-primary]">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium">Clinic Phone</p>
                                    <p className="text-sm font-bold text-gray-700">+1 (555) 789-1234</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex flex-shrink-0 items-center justify-center text-[--color-primary]">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-xs text-gray-500 font-medium">Email Address</p>
                                    <p className="text-sm font-bold text-gray-700 truncate">{doctor.name.split(' ')[1].toLowerCase()}@medipredicta.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Schedule */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                        <CalendarIcon className="w-12 h-12 text-gray-300 mb-3" />
                        <h3 className="text-gray-800 font-bold mb-1">Schedule Available</h3>
                        <p className="text-gray-500 text-sm mb-4">Available for new patient consultations this week.</p>
                        <button 
                            onClick={() => navigate('/appointments')}
                            className="text-[--color-secondary] font-bold text-sm bg-blue-50 px-6 py-2 rounded-full w-full hover:bg-blue-100 transition"
                        >
                            View Calendar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfile;
