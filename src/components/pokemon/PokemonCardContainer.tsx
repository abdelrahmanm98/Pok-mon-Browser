'use client';

import { usePokemonDetailQuery } from '../../hooks/usePokemonQuery';
import { PokemonCard, PokemonCardSkeleton } from './PokemonCard';
import { transformToCardData } from '../../utils/pokemon';
import { InlineError } from '../ui/ErrorMessage';

interface PokemonCardContainerProps {
  id: number;
  name: string;
  onClick: (id: number) => void;
  onHover?: (id: number) => void;
  className?: string;
}

export function PokemonCardContainer({
  id,
  name,
  onClick,
  onHover,
  className = '',
}: PokemonCardContainerProps) {
  const {
    data: pokemon,
    isLoading,
    error,
  } = usePokemonDetailQuery(id, {
    staleTime: 10 * 60 * 1000,
  });

  if (isLoading) {
    return <PokemonCardSkeleton className={className} />;
  }

  if (error || !pokemon) {
    return (
      <div className={`pokemon-card ${className}`}>
        <InlineError message={`Failed to load ${name}`} onRetry={() => {}} />
      </div>
    );
  }

  const cardData = transformToCardData(pokemon);

  return (
    <PokemonCard
      pokemon={cardData}
      onClick={onClick}
      onHover={onHover}
      className={className}
    />
  );
}
