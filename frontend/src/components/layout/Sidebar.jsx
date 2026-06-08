import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
    LayoutDashboard, 
    Users, 
    UserPlus, 
    Stethoscope, 
    Calendar, 
    Activity, 
    BarChart3, 
    BrainCircuit, 
    FileText, 
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    BadgeDollarSign
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user } = useContext(AuthContext);

    const allNavItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/patient-dashboard', icon: LayoutDashboard, label: 'Patient Dashboard' },
        { path: '/patients', icon: Users, label: 'Patients' },
        { path: '/register', icon: UserPlus, label: 'Register Patient' },
        { path: '/doctors', icon: Stethoscope, label: 'Doctors' },
        { path: '/appointments', icon: Calendar, label: 'Appointments' },
        { path: '/payments', icon: CreditCard, label: 'Payments' },
        { path: '/doctor-payments', icon: BadgeDollarSign, label: 'Patient Payments' },
        { path: '/vitals', icon: Activity, label: 'Vitals' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/ai-predictor', icon: BrainCircuit, label: 'AI Predictor' },
        { path: '/reports', icon: FileText, label: 'Reports' },
        { path: '/feedback', icon: MessageSquare, label: 'Feedback' },
    ];

    const navItems = allNavItems.filter(item => {
        if (!user) return false;
        if (user.role === 'patient') {
            return ['/patient-dashboard', '/register', '/doctors', '/appointments', '/payments', '/feedback'].includes(item.path);
        } else {
            // doctor / admin — exclude patient-only items and the patient payment page
            return item.path !== '/patient-dashboard' && item.path !== '/payments';
        }
    });

    return (
        <aside 
            className={`${isOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col relative z-20`}
        >
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
                <div className={`flex items-center gap-2 overflow-hidden ${!isOpen && 'opacity-0 w-0'}`}>
                    <Activity className="text-[--color-secondary] w-8 h-8 shrink-0" />
                    <span className="font-bold text-xl text-[--color-primary] whitespace-nowrap">Medipredicta</span>
                </div>
                {!isOpen && (
                    <div className="w-full flex justify-center">
                       <Activity className="text-[--color-secondary] w-8 h-8 shrink-0" />
                    </div>
                )}
                <button 
                    onClick={toggleSidebar}
                    className="absolute -right-3 top-5 bg-white border border-gray-200 rounded-full p-1 text-gray-500 hover:text-[--color-primary] hover:border-[--color-primary] transition-colors"
                >
                    {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                                ${isActive 
                                    ? 'bg-[--color-primary] text-white shadow-md' 
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-[--color-primary]'
                                }
                            `}
                            title={!isOpen ? item.label : undefined}
                        >
                            <item.icon className={`w-5 h-5 shrink-0 ${isOpen ? '' : 'mx-auto'}`} />
                            <span className={`font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0'}`}>
                                {item.label}
                            </span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="p-4 border-t border-gray-100">
                <div className={`bg-gradient-to-r from-[--color-primary] to-blue-800 rounded-xl p-4 text-white overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
                    <h4 className="font-bold text-sm mb-1">Medipredicta Pro</h4>
                    <p className="text-xs text-blue-100 mb-3">Unlock AI features</p>
                    <button className="w-full bg-white text-[--color-primary] text-xs font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors">
                        Upgrade
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
