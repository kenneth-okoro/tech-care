export default function PatientsSkeleton() {
  return (
    <div className='bg-white rounded-xl p-4 h-full shadow-sm animate-pulse'>
      <div className='h-5 w-1/3 bg-gray-200 rounded mb-4'></div>

      <div className='space-y-3'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className='flex items-center justify-between p-3 rounded-lg'
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gray-200 rounded-full'></div>

              <div className='space-y-2'>
                <div className='h-4 w-32 bg-gray-200 rounded'></div>
                <div className='h-3 w-20 bg-gray-200 rounded'></div>
              </div>
            </div>

            <div className='h-3 w-6 bg-gray-200 rounded'></div>
          </div>
        ))}
      </div>
    </div>
  );
}
