export default function DiagnosisListSkeleton() {
  return (
    <div className='bg-white p-4 rounded-xl shadow-sm animate-pulse'>
      <div className='h-5 w-1/3 bg-gray-200 rounded mb-4'></div>

      <div className='grid grid-cols-3 bg-gray-100 p-3 rounded-lg mb-3'>
        <div className='h-4 bg-gray-200 w-24 rounded'></div>
        <div className='h-4 bg-gray-200 w-32 rounded'></div>
        <div className='h-4 bg-gray-200 w-16 rounded ml-auto'></div>
      </div>

      <div className='space-y-3'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='grid grid-cols-3 items-center'>
            <div className='h-4 bg-gray-200 w-28 rounded'></div>
            <div className='h-4 bg-gray-200 w-40 rounded'></div>
            <div className='h-4 bg-gray-200 w-20 rounded ml-auto'></div>
          </div>
        ))}
      </div>
    </div>
  );
}
