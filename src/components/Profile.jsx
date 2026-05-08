import ProfileDetails from './ProfileDetails';
import LabResults from './LabResults';

export default function Profile({ selectedPatient, isLoading, error }) {
  return (
    <div className='flex flex-col gap-4'>
      <ProfileDetails
        selectedPatient={selectedPatient}
        isLoading={isLoading}
        error={error}
      />

      <LabResults
        selectedPatient={selectedPatient}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
