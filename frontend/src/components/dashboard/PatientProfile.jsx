import React from 'react';

const PatientProfile = ({ patient }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
      <div className="w-24 h-24 rounded-full bg-[--color-primary] flex items-center justify-center text-white text-3xl font-bold shadow-md shrink-0">
        {patient.name.charAt(0)}
      </div>
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-800">{patient.name}</h2>
        <p className="text-gray-500 mb-4">Patient ID: <span className="font-medium text-gray-700">{patient.id}</span></p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-4">
          <div>
            <p className="text-gray-500">Age</p>
            <p className="font-semibold text-gray-800">{patient.age} yrs</p>
          </div>
          <div>
            <p className="text-gray-500">Gender</p>
            <p className="font-semibold text-gray-800">{patient.gender}</p>
          </div>
          <div>
            <p className="text-gray-500">Blood Group</p>
            <p className="font-semibold text-[--color-secondary]">{patient.bloodGroup}</p>
          </div>
          <div>
            <p className="text-gray-500">Admitted</p>
            <p className="font-semibold text-gray-800">{patient.admitDate}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
