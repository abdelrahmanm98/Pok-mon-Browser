interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

export function Container({
  children,
  size = 'xl',
  className = '',
}: ContainerProps) {
  const sizeClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
}

interface PokemonGridProps {
  children: React.ReactNode;
  className?: string;
}

export function PokemonGrid({ children, className = '' }: PokemonGridProps) {
  return (
    <div
      className={`
        grid gap-6 sm:gap-8
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-4 
        2xl:grid-cols-5
        ${className}
      `}
    >
      {children}
    </div>
  );
}

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className = '' }: PageWrapperProps) {
  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>{children}</div>
  );
}

interface ContentSectionProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ContentSection({
  children,
  title,
  subtitle,
  className = '',
}: ContentSectionProps) {
  return (
    <section className={`py-8 ${className}`}>
      {(title || subtitle) && (
        <div className='text-center mb-8'>
          {title && (
            <h1 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-2'>
              {title}
            </h1>
          )}
          {subtitle && (
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
