import DiagnosisListSkeleton from './ui/DiagnosisListSkeleton';

export default function DiagnosisList({ selectedPatient, isLoading, error }) {
  if (isLoading) return <DiagnosisListSkeleton />;
  if (error) return <div>Error loading diagnosis</div>;

  const patient = selectedPatient;

  const diagnosisList = patient?.diagnostic_list || [];

  return (
    <div className='bg-white p-4 rounded-xl shadow-sm'>
      <h3 className='font-bold text-gray-700 mb-4 text-xl'>Diagnostic List</h3>

      <div className='grid grid-cols-3 bg-gray-100 text-gray-500 text-sm font-bold p-3 rounded-lg'>
        <span>Problem/Diagnosis</span>
        <span>Description</span>
        <span className='text-right'>Status</span>
      </div>

      <div className='mt-3 space-y-3 max-h-62.5 overflow-y-auto pr-2'>
        {diagnosisList.map((item, i) => (
          <div
            key={i}
            className='grid grid-cols-3 items-start text-sm text-gray-700'
          >
            <span className='font-medium'>{item.name}</span>

            <span className='text-gray-700'>{item.description}</span>

            <span className='text-right font-medium text-gray-700'>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
