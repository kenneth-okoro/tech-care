export default function LabResultsSkeleton() {
  return (
    <div className='bg-white rounded-xl p-4 shadow-sm animate-pulse'>
      <div className='h-5 w-1/3 bg-gray-200 rounded mb-4'></div>

      <div className='space-y-3'>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className='flex justify-between items-center p-2'>
            <div className='h-4 w-32 bg-gray-200 rounded'></div>
            <div className='h-5 w-5 bg-gray-200 rounded'></div>
          </div>
        ))}
      </div>
    </div>
  );
}
