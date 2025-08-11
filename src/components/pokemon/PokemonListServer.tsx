import { pokemonApi } from '../../services/pokemonApi';
import { transformToCardData } from '../../utils/pokemon';
import { PokemonListClient } from './PokemonListClient';
import type { PokemonCardData } from '../../types/pokemon';
import { PAGINATION } from '../../constants/api';

interface PokemonListServerProps {
  page?: number;
  limit?: number;
  onNavigate?: (path: string) => void;
}

export async function PokemonListServer({
  page = 1,
  limit = PAGINATION.DEFAULT_LIMIT,
  onNavigate,
}: PokemonListServerProps) {
  try {
    const offset = (page - 1) * limit;

    const { pokemonList, count, next, previous } =
      await pokemonApi.getPokemonListWithDetails(limit, offset);

    const pokemonCards: PokemonCardData[] =
      pokemonList.map(transformToCardData);

    const listData = {
      results: pokemonCards,
      count,
      next,
      previous,
    };

    return (
      <PokemonListClient
        initialData={listData}
        initialPage={page}
        limit={limit}
        onNavigate={onNavigate}
      />
    );
  } catch (error) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-xl font-semibold text-gray-900'>
          Failed to load Pokémon
        </h2>
        <p className='text-gray-600 text-center max-w-md'>
          Unable to fetch Pokémon data from the server. Please try refreshing
          the page.
        </p>
        <button
          onClick={() => window.location.reload()}
          className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
        >
          Refresh Page
        </button>
      </div>
    );
  }
}
