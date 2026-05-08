import LabResultsSkeleton from './ui/LabResultsSkeleton';
import downloadIcon from '../assets/download-icon.png';

export default function LabResults({ selectedPatient, isLoading, error }) {
  if (isLoading) return <LabResultsSkeleton />;
  if (error) return <div>Error loading lab results</div>;

  const patient = selectedPatient;

  const labResults = patient?.lab_results || [];

  return (
    <div className='bg-white rounded-xl p-4 shadow-sm'>
      <h3 className='font-bold text-gray-800 mb-4 text-xl'>Lab Results</h3>

      <div className='space-y-2 max-h-62.5 overflow-y-auto pr-2'>
        {labResults.map((item, i) => (
          <div
            key={i}
            className='flex justify-between items-center p-2 rounded-lg cursor-pointer transition hover:bg-gray-100'
          >
            <span className='text-sm font-semibold text-gray-700'>{item}</span>

            <img
              src={downloadIcon}
              alt='download'
              className='w-4 h-4 opacity-70'
            />
          </div>
        ))}
      </div>
    </div>
  );
}
