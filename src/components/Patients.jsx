import { useState } from 'react';
import PatientsSkeleton from './ui/PatientsSkeleton';
import searchIcon from '../assets/search-icon.svg';

export default function Patients({
  data,
  isLoading,
  error,
  selectedPatient,
  setSelectedPatient,
}) {
  const [search, setSearch] = useState('');

  if (isLoading) return <PatientsSkeleton />;
  if (error) return <div>Error loading patients</div>;

  const filteredPatients = data.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className='bg-white rounded-xl p-4 shadow-sm h-full'>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='font-bold text-gray-800 text-xl'>Patients</h2>

        <img src={searchIcon} alt='search' className='w-4 h-4' />
      </div>

      <input
        type='text'
        placeholder='Search patients...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='w-full mb-4 p-2 border border-gray-200 rounded-lg outline-none text-sm'
      />

      <div className='space-y-2 overflow-y-auto max-h-[70vh] pr-2'>
        {filteredPatients.map((patient, i) => (
          <div
            key={i}
            onClick={() => setSelectedPatient(patient)}
            className={`flex justify-between items-center p-3 rounded-lg cursor-pointer transition ${
              selectedPatient?.name === patient.name
                ? 'bg-[#DCFCF7]'
                : 'hover:bg-gray-100'
            }`}
          >
            <div className='flex items-center gap-3'>
              <img
                src={patient.profile_picture}
                alt={patient.name}
                className='w-10 h-10 rounded-full object-cover'
              />

              <div>
                <p className='font-semibold text-sm text-gray-800'>
                  {patient.name}
                </p>

                <p className='text-sm text-gray-500'>
                  {patient.gender}, {patient.age}
                </p>
              </div>
            </div>

            <span className='text-gray-400 font-bold'>•••</span>
          </div>
        ))}
      </div>
    </div>
  );
}
