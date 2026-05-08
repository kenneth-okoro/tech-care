export default function DiagnosisHistorySkeleton() {
  return (
    <div className='bg-white p-4 rounded-xl shadow-sm animate-pulse'>
      <div className='h-5 w-1/3 bg-gray-200 rounded mb-4'></div>

      <div className='bg-gray-100 rounded-xl p-4 mb-4'>
        <div className='flex gap-4'>
          <div className='flex-1 h-40 bg-gray-200 rounded'></div>
          <div className='w-32 space-y-4'>
            <div className='h-6 bg-gray-200 rounded'></div>
            <div className='h-6 bg-gray-200 rounded'></div>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className='h-28 bg-gray-200 rounded-xl'></div>
        ))}
      </div>
    </div>
  );
}
