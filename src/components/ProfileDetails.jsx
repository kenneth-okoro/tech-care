import ProfileDetailsSkeleton from './ui/ProfileDetailsSkeleton';
import birthIcon from '../assets/birth-icon-sm.png';
import femaleIcon from '../assets/female-icon-sm.png';
import phoneIcon from '../assets/phone-icon-sm.png';
import insuranceIcon from '../assets/insurance-icon-sm.png';

export default function ProfileDetails({ isLoading, error, selectedPatient }) {
  if (isLoading) return <ProfileDetailsSkeleton />;
  if (error) return <div>Error loading profile</div>;

  const patient = selectedPatient;

  if (!patient) return null;

  return (
    <div className='bg-white rounded-xl p-6 shadow-sm text-center'>
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className='w-24 h-24 mx-auto rounded-full object-cover mb-3'
      />

      <h3 className='font-semibold text-gray-800 mb-6 text-2xl'>
        {patient.name}
      </h3>

      <div className='space-y-4 text-left'>
        <div className='flex items-center gap-3'>
          <div className='bg-gray-100 p-2 rounded-full'>
            <img src={birthIcon} alt='Birth Icon' className='w-6 h-6' />
          </div>
          <div>
            <p className='text-xs text-gray-500'>Date Of Birth</p>
            <p className='text-sm font-medium text-gray-700'>
              {new Date(patient.date_of_birth).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='bg-gray-100 p-2 rounded-full'>
            <img src={femaleIcon} alt='Female Icon' className='w-6 h-6' />
          </div>
          <div>
            <p className='text-xs text-gray-500'>Gender</p>
            <p className='text-sm font-medium text-gray-700'>
              {patient.gender}
            </p>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='bg-gray-100 p-2 rounded-full'>
            <img src={phoneIcon} alt='Phone Icon' className='w-6 h-6' />
          </div>
          <div>
            <p className='text-xs text-gray-500'>Contact Info.</p>
            <p className='text-sm font-medium text-gray-700'>
              {patient.phone_number}
            </p>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='bg-gray-100 p-2 rounded-full'>
            <img src={phoneIcon} alt='Phone Icon' className='w-6 h-6' />
          </div>
          <div>
            <p className='text-xs text-gray-500'>Emergency Contacts</p>
            <p className='text-sm font-medium text-gray-700'>
              {patient.emergency_contact}
            </p>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='bg-gray-100 p-2 rounded-full'>
            <img src={insuranceIcon} alt='Insurance Icon' className='w-6 h-6' />
          </div>
          <div>
            <p className='text-xs text-gray-500'>Insurance Provider</p>
            <p className='text-sm font-medium text-gray-700'>
              {patient.insurance_type}
            </p>
          </div>
        </div>
      </div>

      <button className='mt-6 w-6/12 bg-teal-400 hover:bg-teal-500 text-gray-700 py-2 rounded-full font-medium cursor-pointer'>
        Show All Information
      </button>
    </div>
  );
}
