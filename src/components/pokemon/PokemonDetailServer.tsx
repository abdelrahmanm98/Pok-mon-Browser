import { pokemonApi } from '../../services/pokemonApi';
import { PokemonDetailClient } from './PokemonDetailClient';
import type { Pokemon } from '../../types/pokemon';

interface PokemonDetailServerProps {
  id: string | number;
}

export function PokemonDetailServer({ id }: PokemonDetailServerProps) {
  let pokemon: Pokemon | null = null;
  let error: any = null;

  try {
    const response = fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (response instanceof Promise) {
      return <PokemonDetailClient initialData={null} />;
    }
  } catch (e) {
    error = e;
  }

  if (error || !pokemon) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-xl font-semibold text-foreground'>
          Pokémon Not Found
        </h2>
        <p className='text-default-500 text-center max-w-md'>
          Unable to fetch Pokémon data for ID: {id}. The Pokémon might not exist
          or there was a server error.
        </p>
        <a
          href='/'
          className='px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors'
        >
          Back to List
        </a>
      </div>
    );
  }

  return <PokemonDetailClient initialData={pokemon} />;
}
