'use client';

import { usePokemonInfiniteQuery } from '../hooks/usePokemonQuery';
import { Container, ContentSection, PokemonGrid } from '../components/layout';
import { PokemonCardContainer } from '../components/pokemon/PokemonCardContainer';
import {
  ErrorMessage,
  LoadMoreButton,
  GridSkeleton,
  CenteredLoading,
} from '../components/ui';
import { PAGINATION } from '../constants/api';

interface LoadMorePageProps {
  onNavigate?: (path: string) => void;
}

export function LoadMorePage({ onNavigate }: LoadMorePageProps = {}) {
  const limit = PAGINATION.DEFAULT_LIMIT;

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = usePokemonInfiniteQuery(limit);

  const handlePokemonClick = (id: number) => {
    const path = `/pokemon/${id}`;
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handlePokemonHover = () => {};

  const totalPokemon =
    data?.pages.reduce((acc, page) => acc + page.results.length, 0) || 0;
  const totalAvailable = data?.pages[0]?.count || 0;

  if (isLoading) {
    return (
      <Container>
        <ContentSection
          title='Pokémon Browser - Load More'
          subtitle='Infinite scroll through all Pokémon'
        >
          <CenteredLoading text='Loading Pokémon...' />
        </ContentSection>
      </Container>
    );
  }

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

  return (
    <Container>
      <ContentSection
        title='Pokémon Browser - Load More'
        subtitle='Infinite scroll through all Pokémon'
      >
        <div className='text-center mb-8'>
          <p className='text-lg text-gray-600'>
            Showing {totalPokemon.toLocaleString()} of{' '}
            {totalAvailable.toLocaleString()} Pokémon
          </p>
          <div className='mt-2 w-full bg-gray-200 rounded-full h-2 max-w-md mx-auto'>
            <div
              className='bg-blue-600 h-2 rounded-full transition-all duration-300'
              style={{
                width: `${Math.min(
                  (totalPokemon / totalAvailable) * 100,
                  100
                )}%`,
              }}
            />
          </div>
        </div>

        <PokemonGrid>
          {data?.pages.map((page, pageIndex) =>
            page.results.map((pokemon) => (
              <PokemonCardContainer
                key={`${pageIndex}-${pokemon.id}`}
                id={pokemon.id!}
                name={pokemon.name}
                onClick={handlePokemonClick}
                onHover={handlePokemonHover}
              />
            ))
          )}
        </PokemonGrid>

        {isFetchingNextPage && (
          <div className='mt-8'>
            <GridSkeleton
              items={limit}
              columns={5}
              className='grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5'
            />
          </div>
        )}

        <LoadMoreButton
          onClick={() => fetchNextPage()}
          loading={isFetchingNextPage}
          hasMore={hasNextPage}
          className='mt-8'
        />

        {!hasNextPage && totalPokemon > 0 && (
          <div className='mt-8 text-center'>
            <p className='text-gray-600'>
              🎉 You've loaded all {totalPokemon.toLocaleString()} Pokémon!
            </p>
          </div>
        )}
      </ContentSection>
    </Container>
  );
}
