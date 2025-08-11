'use client';

import { useState, useTransition } from 'react';
import { Container, ContentSection, PokemonGrid } from '../layout';
import { PokemonCard } from './PokemonCard';
import { Pagination, PaginationInfo, GridSkeleton } from '../ui';
import { calculateTotalPages } from '../../utils/pokemon';
import type { PokemonCardData } from '../../types/pokemon';

interface PokemonListResponse {
  results: PokemonCardData[];
  count: number;
  next: string | null;
  previous: string | null;
}

interface PokemonListClientProps {
  initialData: PokemonListResponse;
  initialPage: number;
  limit: number;
  onNavigate?: (path: string) => void;
}

export function PokemonListClient({
  initialData,
  initialPage,
  limit,
  onNavigate,
}: PokemonListClientProps) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [isPending, startTransition] = useTransition();

  const totalPages = calculateTotalPages(initialData.count, limit);

  const handlePageChange = (newPage: number) => {
    startTransition(() => {
      setCurrentPage(newPage);
    });

    setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.set('page', newPage.toString());

      if (onNavigate) {
        onNavigate(url.pathname + url.search);
      } else {
        window.location.href = url.toString();
      }
    }, 100);
  };

  const handlePokemonClick = (id: number) => {
    const url = `/pokemon/${id}`;

    if (onNavigate) {
      onNavigate(url);
    } else {
      window.location.href = url;
    }
  };

  const handlePokemonHover = (id: number) => {
    console.log(`Hovered on Pokemon ${id}`);
  };

  return (
    <Container>
      <ContentSection
        title='Pokémon Browser'
        subtitle='Discover and explore all Pokémon with detailed information'
      >
        <div className='mb-6'>
          <PaginationInfo
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={initialData.count}
            itemsPerPage={limit}
          />
        </div>

        {isPending ? (
          <GridSkeleton
            items={limit}
            columns={5}
            className='grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5'
          />
        ) : (
          <PokemonGrid className={isPending ? 'opacity-75' : ''}>
            {initialData.results.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                onClick={handlePokemonClick}
                onHover={handlePokemonHover}
              />
            ))}
          </PokemonGrid>
        )}

        {isPending && (
          <div className='mt-4 text-center'>
            <p className='text-sm text-default-500'>Loading new page...</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className='mt-12'>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </ContentSection>
    </Container>
  );
}
