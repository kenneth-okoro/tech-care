export default function ProfileDetailsSkeleton() {
  return (
    <div className='bg-white rounded-xl p-6 shadow-sm animate-pulse'>
      {/* Avatar */}
      <div className='w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4'></div>

      <div className='h-5 w-32 bg-gray-200 mx-auto rounded mb-6'></div>

      <div className='space-y-4'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='flex items-center gap-3'>
            <div className='w-8 h-8 bg-gray-200 rounded-full'></div>
            <div className='flex-1'>
              <div className='h-3 w-24 bg-gray-200 rounded mb-1'></div>
              <div className='h-4 w-32 bg-gray-200 rounded'></div>
            </div>
          </div>
        ))}
      </div>

      <div className='h-10 bg-gray-200 rounded-full mt-6'></div>
    </div>
  );
}
