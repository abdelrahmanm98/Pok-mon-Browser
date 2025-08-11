import type {
  Pokemon,
  PokemonSummary,
  PokemonCardData,
} from '../types/pokemon';
import { POKEMON_TYPE_COLORS } from '../types/pokemon';

export function extractPokemonIdFromUrl(url: string): number {
  const matches = url.match(/\/pokemon\/(\d+)\//);
  return matches ? parseInt(matches[1], 10) : 0;
}

export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(3, '0')}`;
}

export function getBestPokemonImage(pokemon: Pokemon): string {
  const { sprites } = pokemon;

  return (
    sprites.other?.['official-artwork']?.front_default ||
    sprites.other?.home?.front_default ||
    sprites.other?.dream_world?.front_default ||
    sprites.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
  );
}

export function transformPokemonSummary(
  summary: PokemonSummary
): PokemonSummary {
  return {
    ...summary,
    id: extractPokemonIdFromUrl(summary.url),
  };
}

export function transformToCardData(pokemon: Pokemon): PokemonCardData {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image: getBestPokemonImage(pokemon),
    types: pokemon.types.map((t) => t.type.name),
    formattedId: formatPokemonId(pokemon.id),
  };
}

export function getPokemonTypeColor(typeName: string): string {
  return (
    POKEMON_TYPE_COLORS[typeName as keyof typeof POKEMON_TYPE_COLORS] ||
    '#68D391'
  );
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function calculateTotalPages(
  totalCount: number,
  itemsPerPage: number
): number {
  return Math.ceil(totalCount / itemsPerPage);
}

export function getPokemonSpeciesNumber(pokemon: Pokemon): string {
  return `No. ${pokemon.id.toString().padStart(3, '0')}`;
}

export function formatPokemonHeight(heightInDecimeters: number): string {
  const heightInInches = heightInDecimeters * 3.937;
  const feet = Math.floor(heightInInches / 12);
  const inches = Math.round(heightInInches % 12);
  return `${feet}'${inches.toString().padStart(2, '0')}"`;
}

export function formatPokemonWeight(weightInHectograms: number): string {
  const weightInPounds = (weightInHectograms * 2.205).toFixed(1);
  return `${weightInPounds} lbs`;
}

export function getStatColor(statValue: number): string {
  if (statValue >= 100) return '#10B981';
  if (statValue >= 80) return '#F59E0B';
  if (statValue >= 60) return '#EF4444';
  return '#6B7280';
}

export function filterPokemonByType(
  pokemon: Pokemon[],
  typeName: string
): Pokemon[] {
  return pokemon.filter((p) =>
    p.types.some((t) => t.type.name.toLowerCase() === typeName.toLowerCase())
  );
}

export function sortPokemon(
  pokemon: Pokemon[],
  sortBy: 'id' | 'name' | 'height' | 'weight'
): Pokemon[] {
  return [...pokemon].sort((a, b) => {
    switch (sortBy) {
      case 'id':
        return a.id - b.id;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'height':
        return a.height - b.height;
      case 'weight':
        return a.weight - b.weight;
      default:
        return 0;
    }
  });
}
