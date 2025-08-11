import type { PokemonCardData } from '../../types/pokemon';
import { getPokemonTypeColor, capitalize } from '../../utils/pokemon';
import { Card, CardBody, Image, Chip, Skeleton } from '@heroui/react';

interface PokemonCardProps {
  pokemon: PokemonCardData;
  onClick: (id: number) => void;
  onHover?: (id: number) => void;
  className?: string;
  loading?: boolean;
}

export function PokemonCard({
  pokemon,
  onClick,
  onHover,
  className = '',
  loading = false,
}: PokemonCardProps) {
  const handleClick = () => {
    if (!loading) {
      onClick(pokemon.id);
    }
  };

  const handleMouseEnter = () => {
    if (onHover && !loading) {
      onHover(pokemon.id);
    }
  };

  if (loading) {
    return <PokemonCardSkeleton className={`sm:max-w-[280px] ${className}`} />;
  }

  return (
    <Card
      isPressable
      isHoverable
      className={`w-full sm:max-w-[280px] ${className}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      classNames={{
        base: 'group-hover:shadow-lg transition-all duration-200',
        body: 'pb-6',
      }}
    >
      <CardBody className='p-4'>
        <div className='text-xs font-semibold text-default-500 mb-3'>
          {pokemon.formattedId}
        </div>

        <div className='relative mb-4 flex justify-center'>
          <div className='w-24 h-24 bg-gradient-to-br from-content2 to-content3 rounded-full flex items-center justify-center p-2'>
            {pokemon.image ? (
              <Image
                src={pokemon.image}
                alt={capitalize(pokemon.name)}
                classNames={{
                  img: 'w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-200',
                }}
                loading='lazy'
                radius='none'
                removeWrapper
              />
            ) : (
              <div className='w-20 h-20 bg-default-100 rounded-full flex items-center justify-center'>
                <span className='text-default-400 text-xs'>No Image</span>
              </div>
            )}
          </div>
        </div>

        <h3 className='text-lg font-semibold text-foreground mb-3 text-center group-hover:text-primary transition-colors'>
          {capitalize(pokemon.name)}
        </h3>

        <div className='flex flex-wrap justify-center gap-1'>
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

interface TypeBadgeProps {
  type: string;
  size?: 'sm' | 'md' | 'lg';
}

function TypeBadge({ type, size = 'sm' }: TypeBadgeProps) {
  const backgroundColor = getPokemonTypeColor(type);

  return (
    <Chip
      size={size}
      variant='solid'
      classNames={{
        base: 'font-medium',
        content: 'text-white font-medium',
      }}
      style={{ backgroundColor }}
    >
      {capitalize(type)}
    </Chip>
  );
}

interface PokemonCardSkeletonProps {
  className?: string;
}

function PokemonCardSkeleton({ className = '' }: PokemonCardSkeletonProps) {
  return (
    <Card className={`w-full  ${className}`}>
      <CardBody className='p-4'>
        <Skeleton className='w-12 h-4 mb-3 rounded-md' />

        <div className='relative mb-4 flex justify-center'>
          <Skeleton className='w-24 h-24 rounded-full' />
        </div>

        <Skeleton className='w-24 h-6 mx-auto mb-3 rounded-md' />

        <div className='flex justify-center gap-1'>
          <Skeleton className='w-16 h-6 rounded-full' />
          <Skeleton className='w-12 h-6 rounded-full' />
        </div>
      </CardBody>
    </Card>
  );
}

export { TypeBadge, PokemonCardSkeleton };
