'use client';

let HeroUIComponents: any;

try {
  HeroUIComponents = (await import('@heroui/react')) as any;
} catch (error) {
  console.warn('Hero UI not available, using fallback components');

  HeroUIComponents = {
    Card: ({ children, className = '', classNames = {}, ...props }: any) => {
      const baseClass = classNames.base || '';
      const bodyClass = classNames.body || '';

      return (
        <div
          className={`bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 ${baseClass} ${className}`}
          {...props}
        >
          {children}
        </div>
      );
    },
    CardBody: ({ children, className = '', ...props }: any) => (
      <div className={`p-4 ${className}`} {...props}>
        {children}
      </div>
    ),
    Button: ({
      children,
      className = '',
      color = 'default',
      variant = 'solid',
      size = 'md',
      isIconOnly = false,
      onPress,
      onClick,
      ...props
    }: any) => {
      const baseClasses =
        'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

      const sizeClasses = isIconOnly
        ? {
            sm: 'h-8 w-8 text-sm',
            md: 'h-10 w-10 text-sm',
            lg: 'h-12 w-12 text-base',
          }
        : {
            sm: 'h-8 px-3 text-sm',
            md: 'h-10 px-4 text-sm',
            lg: 'h-12 px-6 text-base',
          };

      const getVariantClasses = (color: string, variant: string) => {
        if (variant === 'light') {
          return (
            {
              default: 'text-gray-700 hover:bg-gray-100',
              primary: 'text-blue-600 hover:bg-blue-50',
              danger: 'text-red-600 hover:bg-red-50',
              success: 'text-green-600 hover:bg-green-50',
              warning: 'text-yellow-600 hover:bg-yellow-50',
              secondary: 'text-purple-600 hover:bg-purple-50',
            }[color] || 'text-gray-700 hover:bg-gray-100'
          );
        }

        return (
          {
            default:
              variant === 'solid'
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'text-gray-900 border border-gray-300 hover:bg-gray-50',
            primary:
              variant === 'solid'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'text-blue-600 border border-blue-300 hover:bg-blue-50',
            danger:
              variant === 'solid'
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'text-red-600 border border-red-300 hover:bg-red-50',
            success:
              variant === 'solid'
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'text-green-600 border border-green-300 hover:bg-green-50',
            warning:
              variant === 'solid'
                ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                : 'text-yellow-600 border border-yellow-300 hover:bg-yellow-50',
            secondary:
              variant === 'solid'
                ? 'bg-purple-600 text-white hover:bg-purple-700'
                : 'text-purple-600 border border-purple-300 hover:bg-purple-50',
          }[color] || 'bg-gray-900 text-white hover:bg-gray-800'
        );
      };

      const handleClick = onPress || onClick;

      return (
        <button
          className={`${baseClasses} ${sizeClasses[size]} ${getVariantClasses(
            color,
            variant
          )} rounded-md ${className}`}
          onClick={handleClick}
          {...props}
        >
          {children}
        </button>
      );
    },
    Chip: ({
      children,
      className = '',
      classNames = {},
      color = 'default',
      variant = 'solid',
      size = 'md',
      ...props
    }: any) => {
      const baseClasses = 'inline-flex items-center font-medium';

      const sizeClasses = {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-2 text-base',
      };

      const colorClasses = {
        default:
          variant === 'solid'
            ? 'bg-gray-100 text-gray-900'
            : 'border border-gray-300 text-gray-700',
        primary:
          variant === 'solid'
            ? 'bg-blue-100 text-blue-900'
            : 'border border-blue-300 text-blue-700',
        danger:
          variant === 'solid'
            ? 'bg-red-100 text-red-900'
            : 'border border-red-300 text-red-700',
        success:
          variant === 'solid'
            ? 'bg-green-100 text-green-900'
            : 'border border-green-300 text-green-700',
        warning:
          variant === 'solid'
            ? 'bg-yellow-100 text-yellow-900'
            : 'border border-yellow-300 text-yellow-700',
        secondary:
          variant === 'solid'
            ? 'bg-purple-100 text-purple-900'
            : 'border border-purple-300 text-purple-700',
      };

      const baseClass = classNames.base || '';
      const contentClass = classNames.content || '';

      return (
        <span
          className={`${baseClasses} ${sizeClasses[size]} ${colorClasses[color]} rounded-full ${baseClass} ${className}`}
          {...props}
        >
          <span className={contentClass}>{children}</span>
        </span>
      );
    },
    Progress: ({
      value = 0,
      maxValue = 100,
      color = 'primary',
      size = 'md',
      className = '',
      ...props
    }: any) => {
      const percentage = Math.min((value / maxValue) * 100, 100);

      const sizeClasses = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
      };

      const colorClasses = {
        primary: 'bg-blue-600',
        danger: 'bg-red-600',
        success: 'bg-green-600',
        warning: 'bg-yellow-600',
        secondary: 'bg-purple-600',
      };

      return (
        <div
          className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]} ${className}`}
          {...props}
        >
          <div
            className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      );
    },
    Spinner: ({
      size = 'md',
      color = 'primary',
      className = '',
      ...props
    }: any) => {
      const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
      };

      const colorClasses = {
        primary: 'text-blue-600',
        danger: 'text-red-600',
        success: 'text-green-600',
        warning: 'text-yellow-600',
        secondary: 'text-purple-600',
      };

      return (
        <div
          className={`animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
          {...props}
        >
          <svg className='w-full h-full' viewBox='0 0 24 24' fill='none'>
            <circle
              cx='12'
              cy='12'
              r='10'
              stroke='currentColor'
              strokeWidth='4'
              className='opacity-25'
            />
            <path
              fill='currentColor'
              d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
              className='opacity-75'
            />
          </svg>
        </div>
      );
    },
    Navbar: ({
      children,
      className = '',
      maxWidth = 'xl',
      isBordered = false,
      ...props
    }: any) => (
      <nav
        className={`bg-white shadow-sm ${
          isBordered ? 'border-b border-gray-200' : ''
        } ${className}`}
        {...props}
      >
        <div
          className={`mx-auto ${
            maxWidth === 'xl' ? 'max-w-7xl' : 'container'
          } px-4 sm:px-6 lg:px-8`}
        >
          <div className='flex h-16 justify-between items-center'>
            {children}
          </div>
        </div>
      </nav>
    ),
    NavbarBrand: ({ children, className = '', ...props }: any) => (
      <div className={`flex items-center ${className}`} {...props}>
        {children}
      </div>
    ),
    NavbarContent: ({
      children,
      className = '',
      justify = 'start',
      ...props
    }: any) => {
      const justifyClasses = {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
      };

      return (
        <div
          className={`flex items-center gap-4 ${justifyClasses[justify]} ${className}`}
          {...props}
        >
          {children}
        </div>
      );
    },
    NavbarItem: ({ children, className = '', ...props }: any) => (
      <div className={className} {...props}>
        {children}
      </div>
    ),
    Avatar: ({
      name = '',
      size = 'md',
      className = '',
      classNames = {},
      ...props
    }: any) => {
      const sizeClasses = {
        sm: 'w-8 h-8 text-sm',
        md: 'w-10 w-10 text-base',
        lg: 'w-12 h-12 text-lg',
      };

      const baseClass = classNames.base || 'bg-gray-600';
      const nameClass = classNames.name || 'text-white font-bold';

      return (
        <div
          className={`${sizeClasses[size]} ${baseClass} rounded-full flex items-center justify-center ${className}`}
          {...props}
        >
          <span className={nameClass}>{name.charAt(0).toUpperCase()}</span>
        </div>
      );
    },
    Image: ({
      src,
      alt,
      className = '',
      classNames = {},
      loading = 'lazy',
      radius = 'md',
      removeWrapper = false,
      ...props
    }: any) => {
      const radiusClasses = {
        none: '',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        full: 'rounded-full',
      };

      const imgClass = classNames.img || '';
      const wrapperClass = classNames.wrapper || '';

      const imageElement = (
        <img
          src={src}
          alt={alt}
          loading={loading}
          className={`${radiusClasses[radius]} ${imgClass} ${className}`}
          {...props}
        />
      );

      if (removeWrapper) {
        return imageElement;
      }

      return (
        <div className={`inline-block ${wrapperClass}`}>{imageElement}</div>
      );
    },
  };
}

export const {
  Card,
  CardBody,
  Button,
  Chip,
  Progress,
  Spinner,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Avatar,
  Image,
} = HeroUIComponents;
