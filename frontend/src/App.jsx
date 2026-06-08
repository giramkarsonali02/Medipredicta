import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import RegisterAccount from './pages/RegisterAccount';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/layout/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import PatientDashboard from './pages/PatientDashboard';
import Patients from './pages/Patients';
import RegisterPatient from './pages/RegisterPatient';
import Doctors from './pages/Doctors';
import DoctorProfile from './pages/DoctorProfile';
import Appointments from './pages/Appointments';
import Vitals from './pages/Vitals';
import Analytics from './pages/Analytics';
import AiPredictor from './pages/AiPredictor';
import Reports from './pages/Reports';
import Feedback from './pages/Feedback';
import Payments from './pages/Payments';
import DoctorPayments from './pages/DoctorPayments';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[--color-bg]">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<RegisterAccount />} />
            
            {/* Admin & Doctor Only Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin', 'doctor']} />}>
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/vitals" element={<Vitals />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/ai-predictor" element={<AiPredictor />} />
                <Route path="/doctor-payments" element={<DoctorPayments />} />
              </Route>
            </Route>

            {/* General Protected Routes (Patients, Doctors, Admins) */}
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/patient-dashboard" element={<PatientDashboard />} />
                <Route path="/register" element={<RegisterPatient />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/doctor/:id" element={<DoctorProfile />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/feedback" element={<Feedback />} />
              </Route>
            </Route>

            <Route path="/unauthorized" element={<div className="p-8 text-center text-red-500">You are not authorized to view this page.</div>} />
          </Routes>
        </div>
        <ToastContainer position="top-right" />
      </Router>
    </AuthProvider>
  );
}

export default App;
