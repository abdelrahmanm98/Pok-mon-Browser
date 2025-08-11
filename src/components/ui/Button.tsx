import { LoadingSpinner } from './LoadingSpinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white focus:ring-gray-500',
    outline:
      'border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 focus:ring-blue-500',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner size='sm' color='white' className='mr-2' />}
      {children}
    </button>
  );
}

interface LoadMoreButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  hasMore?: boolean;
  className?: string;
}

export function LoadMoreButton({
  onClick,
  loading = false,
  disabled = false,
  hasMore = true,
  className = '',
}: LoadMoreButtonProps) {
  if (!hasMore) {
    return (
      <div className={`text-center p-4 text-gray-500 ${className}`}>
        <p>No more Pokémon to load</p>
      </div>
    );
  }

  return (
    <div className={`text-center p-4 ${className}`}>
      <Button
        onClick={onClick}
        loading={loading}
        disabled={disabled}
        size='lg'
        color='default'
        className='min-w-[200px] !bg-black text-white'
      >
        {loading ? 'Loading...' : 'Load More Pokémon'}
      </Button>
    </div>
  );
}
