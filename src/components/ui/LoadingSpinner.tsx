interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white';
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  color = 'primary',
  className = '',
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  const colorClasses = {
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    white: 'text-white',
  };

  return (
    <div
      className={`animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
    >
      <svg
        className='w-full h-full'
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
      >
        <circle
          className='opacity-25'
          cx='12'
          cy='12'
          r='10'
          stroke='currentColor'
          strokeWidth='4'
        ></circle>
        <path
          className='opacity-75'
          fill='currentColor'
          d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
        ></path>
      </svg>
    </div>
  );
}

interface CenteredLoadingProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function CenteredLoading({
  text = 'Loading...',
  size = 'lg',
  className = '',
}: CenteredLoadingProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 ${className}`}
    >
      <LoadingSpinner size={size} />
      <p className='mt-3 text-gray-600 text-sm'>{text}</p>
    </div>
  );
}

interface GridSkeletonProps {
  items?: number;
  columns?: number;
  className?: string;
}

export function GridSkeleton({
  items = 20,
  columns = 5,
  className = '',
}: GridSkeletonProps) {
  return (
    <div className={`grid gap-6 ${className}`}>
      {Array.from({ length: items }, (_, index) => (
        <div key={index} className='pokemon-card p-4'>
          {/* Pokemon Number Skeleton */}
          <div className='loading-skeleton h-4 w-12 mb-2'></div>

          {/* Pokemon Image Skeleton */}
          <div className='relative mb-4 flex justify-center'>
            <div className='w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center'>
              <div className='loading-skeleton w-20 h-20 rounded-full'></div>
            </div>
          </div>

          {/* Pokemon Name Skeleton */}
          <div className='loading-skeleton h-6 w-24 mx-auto mb-3'></div>

          {/* Pokemon Types Skeleton */}
          <div className='flex justify-center gap-1'>
            <div className='loading-skeleton h-6 w-16 rounded-full'></div>
            <div className='loading-skeleton h-6 w-12 rounded-full'></div>
          </div>
        </div>
      ))}
    </div>
  );
}
