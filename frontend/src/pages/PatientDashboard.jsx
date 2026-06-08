import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import PatientProfile from '../components/dashboard/PatientProfile';
import VitalCard from '../components/dashboard/VitalCard';
import VitalsChart from '../components/dashboard/VitalsChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import { Activity, HeartPulse, Droplet, Thermometer, Wind, CreditCard, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const mockPatient = {
  id: 'PT-89452',
  name: 'Eleanor Pena',
  age: 45,
  gender: 'Female',
  bloodGroup: 'O+',
  admitDate: 'Oct 10, 2026',
};

const mockActivities = [
  { type: 'alert', title: 'High Blood Pressure', description: 'BP recorded at 145/92 mmHg. Nurse notified.', time: '10:30 AM' },
  { type: 'record', title: 'Vitals Checked', description: 'Routine morning vitals check completed by Dr. Smith.', time: '08:00 AM' },
  { type: 'check', title: 'Medication Administered', description: 'Lisinopril 10mg taken.', time: '07:30 AM' },
  { type: 'record', title: 'Glucose Monitor', description: 'Fasting glucose level at 105 mg/dL.', time: '07:00 AM' },
];

const mockChartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  heartRate: [72, 75, 78, 74, 82, 76, 73],
  bloodPressureSystolic: [120, 122, 125, 130, 145, 135, 128]
};

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState([]);

  // Merge the logged-in user's data with the mock data structurally to give the illusion of a live profile
  const displayPatient = {
    ...mockPatient,
    name: user?.name || mockPatient.name,
    id: user?._id ? `PT-${user._id.substring(0, 6).toUpperCase()}` : mockPatient.id
  };

  useEffect(() => {
    const init = async () => {
      // Simulate loading data
      setTimeout(() => setLoading(false), 800);
      // Fetch payments
      try {
        const res = await fetch('http://localhost:5000/api/payments/mine', {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.length === 0) {
            // Provide mock payments so the dashboard looks active
            setPayments([
              { _id: 'mock1', amount: 1500, status: 'Paid' },
              { _id: 'mock2', amount: 1000, status: 'Paid' }
            ]);
          } else {
            setPayments(data);
          }
        }
      } catch (e) {
        // silently ignore
      }
    };
    init();
    // eslint-disable-next-line
  }, []);

  const handleDownload = () => {
    const receiptContent = `
==============================================
          MEDIPREDICTA MEDICAL REPORT
==============================================
Date      : ${new Date().toLocaleDateString()}
Report ID : REP-${Math.floor(Math.random() * 1000000)}

[ PATIENT DETAILS ]
----------------------------------------------
Patient ID   : ${displayPatient.id}
Name         : ${displayPatient.name}
Age          : ${displayPatient.age}
Gender       : ${displayPatient.gender}
Blood Group  : ${displayPatient.bloodGroup}

[ CLINICAL OBSERVATIONS & CHECKUPS ]
----------------------------------------------
Consultation : Normal Routine Checkup
Blood Pres.  : 120/80 mmHg (Normal)
Heart Rate   : 73 bpm (Normal)
Body Temp    : 36.8 °C (Normal)
Resp. Rate   : 16 breaths/min
O2 Saturation: 98% on room air

[ LABORATORY TESTS (FASTING) ]
----------------------------------------------
Blood Sugar  : 95 mg/dL (Normal)
Cholesterol  : 155 mg/dL (Optimal)
Hemoglobin   : 14.2 g/dL (Normal)

[ DOCTOR NOTES ]
----------------------------------------------
Patient is showing excellent vitals. 
Advised to continue current diet plan and 
maintain regular cardiovascular exercises.
No medication prescribed at this time.

==============================================
Signature: Dr. Smith (Chief Physician)
Thank you for trusting Medipredicta Hospital.
==============================================
    `.trim();

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Medical_Report_${displayPatient.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success('Medical report downloaded successfully!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[--color-bg]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[--color-primary]"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-xl shadow-gray-200/50 relative overflow-hidden border border-gray-100/80">
        {/* Decorative realistic background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-[--color-secondary]/10 rounded-full blur-2xl -mb-10 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 tracking-tight drop-shadow-sm mb-3">Health Insights</h1>
          <p className="text-gray-500 font-medium text-sm md:text-base max-w-lg">Monitor your personalized vital signs and clinical progress recorded securely by your doctors.</p>
        </div>
        
        <button onClick={handleDownload} className="relative z-10 mt-6 sm:mt-0 bg-gray-900 hover:bg-black text-white px-6 py-3.5 rounded-2xl text-sm font-bold shadow-xl shadow-gray-900/20 transition-all hover:-translate-y-1 flex items-center gap-2 group ring-1 ring-gray-800">
           <svg className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
           Download Full Report
        </button>
      </div>

      {/* Payment Summary Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="p-3 rounded-2xl bg-blue-50">
          <CreditCard className="w-7 h-7 text-[--color-primary]" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 mb-1">Payment Summary</h3>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span className="text-sm text-gray-600">Total Paid: <strong className="text-gray-800">₹{payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-gray-600">Bills: <strong className="text-gray-800">{payments.length}</strong></span>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/payments')}
          className="bg-[--color-primary] hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow transition-all hover:-translate-y-0.5 flex items-center gap-2"
        >
          <CreditCard className="w-4 h-4" /> Make Payment
        </button>
      </div>

      {/* Profile Section */}
      <PatientProfile patient={displayPatient} />

      {/* Vitals Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <VitalCard 
          title="Heart Rate" value="73" unit="bpm" 
          icon={HeartPulse} colorClass="bg-red-500" 
          status="Normal" trend={-2.4} 
        />
        <VitalCard 
          title="Blood Pressure" value="128/82" unit="mmHg" 
          icon={Activity} colorClass="bg-blue-500" 
          status="Slightly Elevated" trend={5.2} 
        />
        <VitalCard 
          title="Glucose Level" value="105" unit="mg/dL" 
          icon={Droplet} colorClass="bg-yellow-500" 
          status="Normal" trend={0.5} 
        />
        <VitalCard 
          title="Body Temp" value="36.8" unit="°C" 
          icon={Thermometer} colorClass="bg-orange-500" 
          status="Normal" trend={-0.1} 
        />
        <VitalCard 
          title="Oxygen Level (SpO2)" value="98" unit="%" 
          icon={Wind} colorClass="bg-blue-500" 
          status="Normal" trend={-0.3} 
        />
      </div>

      {/* Charts & Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <VitalsChart 
            title="Heart Rate Trend" 
            data={{ labels: mockChartData.labels, values: mockChartData.heartRate }} 
            colorPrimary="#ef4444" // red-500
            colorBg="rgba(239, 68, 68, 0.1)"
          />
          <VitalsChart 
            title="Blood Pressure (Systolic)" 
            data={{ labels: mockChartData.labels, values: mockChartData.bloodPressureSystolic }} 
            colorPrimary="#0f3460" // primary
            colorBg="rgba(15, 52, 96, 0.1)"
          />
        </div>
        
        <div className="lg:col-span-1">
          <RecentActivity activities={mockActivities} />
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
