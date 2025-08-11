export const API_BASE_URL = 'https://pokeapi.co/api/v2';

export const API_ENDPOINTS = {
  pokemon: '/pokemon',
  pokemonSpecies: '/pokemon-species',
  pokemonList: (limit: number, offset: number) =>
    `/pokemon?limit=${limit}&offset=${offset}`,
  pokemonById: (id: string | number) => `/pokemon/${id}`,
} as const;

export const PAGINATION = {
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
  ITEMS_PER_PAGE_OPTIONS: [10, 20, 50, 100],
} as const;

export const QUERY_KEYS = {
  pokemon: ['pokemon'] as const,
  pokemonList: (page: number, limit: number) =>
    ['pokemon', 'list', page, limit] as const,
  pokemonDetail: (id: string | number) => ['pokemon', 'detail', id] as const,
  pokemonInfinite: ['pokemon', 'infinite'] as const,
} as const;

export const CACHE_CONFIG = {
  staleTime: 5 * 60 * 1000,
  cacheTime: 10 * 60 * 1000,
  refetchOnWindowFocus: false,
  retry: 3,
} as const;
