import { useEffect, useState } from 'react';
import { usePatients } from '../hooks/usePatients';
import Header from './Header';
import Patients from './Patients';
import Diagnosis from './Diagnosis';
import Profile from './Profile';

export default function Dashboard() {
  const { data, isLoading, error } = usePatients();

  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    if (data?.length && !selectedPatient) {
      setSelectedPatient(data[0]);
    }
  }, [data, selectedPatient]);

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Header />

      <div className='mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4'>
        <div className='lg:col-span-3'>
          <Patients
            data={data}
            isLoading={isLoading}
            error={error}
            selectedPatient={selectedPatient}
            setSelectedPatient={setSelectedPatient}
          />
        </div>

        <div className='lg:col-span-6'>
          <Diagnosis
            selectedPatient={selectedPatient}
            isLoading={isLoading}
            error={error}
          />
        </div>

        <div className='lg:col-span-3'>
          <Profile
            selectedPatient={selectedPatient}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
