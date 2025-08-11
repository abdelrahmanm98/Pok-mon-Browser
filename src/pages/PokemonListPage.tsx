'use client';

import { usePokemonListQuery } from '../hooks/usePokemonQuery';
import { useState, useEffect } from 'react';
import { Container, ContentSection, PokemonGrid } from '../components/layout';
import { PokemonCardContainer } from '../components/pokemon/PokemonCardContainer';
import {
  ErrorMessage,
  Pagination,
  PaginationInfo,
  GridSkeleton,
} from '../components/ui';
import { calculateTotalPages } from '../utils/pokemon';
import { PAGINATION } from '../constants/api';

interface PokemonListPageProps {
  onNavigate: (path: string) => void;
}

export function PokemonListPage({ onNavigate }: PokemonListPageProps) {
  const [page, setPage] = useState(1);
  const limit = PAGINATION.DEFAULT_LIMIT;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const pageParam = urlParams.get('page');
      if (pageParam) {
        const pageNumber = parseInt(pageParam);
        if (pageNumber > 0) {
          setPage(pageNumber);
        }
      }
    }
  }, []);

  const { data, isLoading, error, refetch, isFetching } = usePokemonListQuery(
    page,
    limit
  );

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    const url = new URL(window.location.href);
    url.searchParams.set('page', newPage.toString());
    onNavigate(url.pathname + url.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePokemonClick = (id: number) => {
    onNavigate(`/pokemon/${id}`);
  };

  const handlePokemonHover = () => {};

  if (error) {
    return (
      <Container>
        <ContentSection>
          <ErrorMessage
            title='Failed to load Pokémon'
            message='There was an error loading the Pokémon data. Please try again.'
            onRetry={refetch}
            variant='card'
          />
        </ContentSection>
      </Container>
    );
  }

  const totalPages = data ? calculateTotalPages(data.count, limit) : 0;

  return (
    <Container>
      <ContentSection
        title='Pokémon Browser'
        subtitle='Discover and explore all Pokémon with detailed information'
      >
        {data && (
          <div className='mb-6'>
            <PaginationInfo
              currentPage={page}
              totalPages={totalPages}
              totalItems={data.count}
              itemsPerPage={limit}
            />
          </div>
        )}

        {isLoading ? (
          <GridSkeleton
            items={limit}
            columns={5}
            className='grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5'
          />
        ) : (
          <PokemonGrid className={isFetching && data ? 'opacity-75' : ''}>
            {data?.results.map((pokemon) => (
              <PokemonCardContainer
                key={pokemon.id}
                id={pokemon.id!}
                name={pokemon.name}
                onClick={handlePokemonClick}
                onHover={handlePokemonHover}
              />
            ))}
          </PokemonGrid>
        )}

        {isFetching && data && (
          <div className='mt-4 text-center'>
            <p className='text-sm text-gray-600'>Updating data...</p>
          </div>
        )}

        {data && totalPages > 1 && (
          <div className='mt-12'>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </ContentSection>
    </Container>
  );
}
