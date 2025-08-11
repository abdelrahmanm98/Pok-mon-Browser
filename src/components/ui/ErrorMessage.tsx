interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
  className?: string;
  variant?: 'default' | 'minimal' | 'card';
}

export function ErrorMessage({
  title = 'Something went wrong',
  message = 'Please try again later.',
  onRetry,
  retryText = 'Try Again',
  className = '',
  variant = 'default',
}: ErrorMessageProps) {
  const baseClasses = 'text-center';

  const variantClasses = {
    default: 'p-8',
    minimal: 'p-4',
    card: 'p-6 bg-white rounded-lg shadow-lg border border-red-200',
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {/* Error Icon */}
      <div className='flex justify-center mb-4'>
        <div className='w-16 h-16 bg-red-100 rounded-full flex items-center justify-center'>
          <svg
            className='w-8 h-8 text-red-600'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
            />
          </svg>
        </div>
      </div>

      {/* Error Content */}
      <h3 className='text-lg font-semibold text-gray-900 mb-2'>{title}</h3>
      <p className='text-gray-600 mb-6 max-w-md mx-auto'>{message}</p>

      {/* Retry Button */}
      {onRetry && (
        <button
          onClick={onRetry}
          className='inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
        >
          <svg
            className='w-4 h-4 mr-2'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
            />
          </svg>
          {retryText}
        </button>
      )}
    </div>
  );
}

interface InlineErrorProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function InlineError({
  message,
  onRetry,
  className = '',
}: InlineErrorProps) {
  return (
    <div
      className={`flex items-center justify-center p-4 text-red-600 ${className}`}
    >
      <svg
        className='w-5 h-5 mr-2 flex-shrink-0'
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        stroke='currentColor'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        />
      </svg>
      <span className='text-sm mr-3'>{message}</span>
      {onRetry && (
        <button
          onClick={onRetry}
          className='text-sm text-blue-600 hover:text-blue-800 underline'
        >
          Retry
        </button>
      )}
    </div>
  );
}

interface ErrorFallbackProps {
  error: Error;
  resetError: () => void;
}

export function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
      <div className='max-w-md w-full'>
        <ErrorMessage
          title='Application Error'
          message={
            process.env.NODE_ENV === 'development'
              ? error.message
              : 'An unexpected error occurred. Please refresh the page or try again later.'
          }
          onRetry={resetError}
          retryText='Reload Page'
          variant='card'
        />

        {process.env.NODE_ENV === 'development' && (
          <details className='mt-4 p-4 bg-gray-100 rounded-lg'>
            <summary className='cursor-pointer text-sm font-medium text-gray-700'>
              Error Details (Development)
            </summary>
            <pre className='mt-2 text-xs text-gray-600 whitespace-pre-wrap overflow-auto'>
              {error.stack}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
