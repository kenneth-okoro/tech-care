import DiagnosisHistory from './DiagnosisHistory';
import DiagnosisList from './DiagnosisList';

export default function Diagnosis({ selectedPatient, isLoading, error }) {
  return (
    <div className='flex flex-col gap-4'>
      <DiagnosisHistory
        selectedPatient={selectedPatient}
        isLoading={isLoading}
        error={error}
      />

      <DiagnosisList
        selectedPatient={selectedPatient}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
