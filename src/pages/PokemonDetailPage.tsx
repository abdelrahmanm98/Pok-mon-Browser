'use client';

import { usePokemonDetailQuery } from '../hooks/usePokemonQuery';
import { Container, ContentSection } from '../components/layout';
import { SimpleBreadcrumb } from '../components/layout/SimpleBreadcrumb';
import { TypeBadge } from '../components/pokemon/PokemonCard';
import { ErrorMessage, CenteredLoading, Button } from '../components/ui';
import {
  getBestPokemonImage,
  formatPokemonId,
  formatPokemonHeight,
  formatPokemonWeight,
  capitalize,
  getStatColor,
} from '../utils/pokemon';

interface PokemonDetailPageProps {
  id: string;
  onNavigate: (path: string) => void;
}

export function PokemonDetailPage({ id, onNavigate }: PokemonDetailPageProps) {
  const {
    data: pokemon,
    isLoading,
    error,
    refetch,
  } = usePokemonDetailQuery(id);

  const handleBack = () => {
    onNavigate('/');
  };

  if (isLoading) {
    return (
      <Container>
        <ContentSection>
          <div className='mb-6'>
            <Button variant='outline' onClick={handleBack}>
              ← Back
            </Button>
          </div>
          <CenteredLoading text='Loading Pokémon details...' size='xl' />
        </ContentSection>
      </Container>
    );
  }

  if (error || !pokemon) {
    return (
      <Container>
        <ContentSection>
          <div className='mb-6'>
            <Button variant='outline' onClick={handleBack}>
              ← Back
            </Button>
          </div>
          <ErrorMessage
            title='Pokémon Not Found'
            message="The Pokémon you're looking for could not be found."
            onRetry={refetch}
            variant='card'
          />
        </ContentSection>
      </Container>
    );
  }

  const pokemonImage = getBestPokemonImage(pokemon);
  const formattedId = formatPokemonId(pokemon.id);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Pokémon', href: '/' },
    { label: pokemon ? capitalize(pokemon.name) : 'Loading...' },
  ];

  return (
    <Container size='xl'>
      <ContentSection>
        <div className='mb-6 flex justify-between items-start sm:items-center flex-col sm:flex-row gap-2'>
          <Button variant='outline' onClick={handleBack}>
            ← Back
          </Button>
          <SimpleBreadcrumb items={breadcrumbItems} />
        </div>

        <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
          <div className='bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8'>
            <div className='text-center'>
              <p className='text-lg font-semibold opacity-90 mb-2'>
                {formattedId}
              </p>
              <h1 className='text-4xl font-bold capitalize mb-4'>
                {pokemon.name}
              </h1>
              <div className='flex justify-center gap-2'>
                {pokemon.types.map((type) => (
                  <TypeBadge
                    key={type.type.name}
                    type={type.type.name}
                    size='md'
                  />
                ))}
              </div>
            </div>
          </div>

          <div className='p-8'>
            <div className='grid md:grid-cols-2 gap-8'>
              <div className='text-center'>
                <div className='bg-gray-50 rounded-xl p-8 mb-6'>
                  {pokemonImage ? (
                    <img
                      src={pokemonImage}
                      alt={capitalize(pokemon.name)}
                      className='w-48 h-48 mx-auto object-contain'
                    />
                  ) : (
                    <div className='w-48 h-48 mx-auto bg-gray-200 rounded-lg flex items-center justify-center'>
                      <span className='text-gray-400'>No Image</span>
                    </div>
                  )}
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='bg-blue-50 rounded-lg p-4'>
                    <p className='text-sm text-gray-600 mb-1'>Height</p>
                    <p className='text-xl font-semibold'>
                      {formatPokemonHeight(pokemon.height)}
                    </p>
                  </div>
                  <div className='bg-green-50 rounded-lg p-4'>
                    <p className='text-sm text-gray-600 mb-1'>Weight</p>
                    <p className='text-xl font-semibold'>
                      {formatPokemonWeight(pokemon.weight)}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className='text-2xl font-bold mb-6'>Base Stats</h2>
                <div className='space-y-4'>
                  {pokemon.stats.map((stat) => {
                    const statName = stat.stat.name.replace('-', ' ');
                    const statValue = stat.base_stat;
                    const statColor = getStatColor(statValue);
                    const statPercentage = Math.min(
                      (statValue / 200) * 100,
                      100
                    );

                    return (
                      <div key={stat.stat.name}>
                        <div className='flex justify-between items-center mb-2'>
                          <span className='font-medium capitalize text-gray-700'>
                            {statName}
                          </span>
                          <span
                            className='font-bold'
                            style={{ color: statColor }}
                          >
                            {statValue}
                          </span>
                        </div>
                        <div className='w-full bg-gray-200 rounded-full h-3'>
                          <div
                            className='h-3 rounded-full transition-all duration-500'
                            style={{
                              width: `${statPercentage}%`,
                              backgroundColor: statColor,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className='mt-8'>
                  <h3 className='text-xl font-bold mb-4'>Abilities</h3>
                  <div className='space-y-2'>
                    {pokemon.abilities.map((ability) => (
                      <div
                        key={ability.ability.name}
                        className={`
                          px-4 py-2 rounded-lg border
                          ${
                            ability.is_hidden
                              ? 'bg-purple-50 border-purple-200 text-purple-800'
                              : 'bg-gray-50 border-gray-200 text-gray-800'
                          }
                        `}
                      >
                        <span className='font-medium capitalize'>
                          {ability.ability.name.replace('-', ' ')}
                        </span>
                        {ability.is_hidden && (
                          <span className='ml-2 text-xs font-semibold'>
                            Hidden
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>
    </Container>
  );
}
