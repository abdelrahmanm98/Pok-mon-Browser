import {
  useQuery,
  useInfiniteQuery,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { pokemonApi } from '../services/pokemonApi';
import { QUERY_KEYS, CACHE_CONFIG } from '../constants/api';
import type { Pokemon, PokemonListResponse } from '../types/pokemon';

export function usePokemonListQuery(
  page: number = 1,
  limit: number = 20,
  options?: Partial<UseQueryOptions<PokemonListResponse>>
) {
  const offset = (page - 1) * limit;

  return useQuery({
    queryKey: QUERY_KEYS.pokemonList(page, limit),
    queryFn: () => pokemonApi.getPokemonList(limit, offset),
    staleTime: CACHE_CONFIG.staleTime,
    gcTime: CACHE_CONFIG.cacheTime,
    refetchOnWindowFocus: CACHE_CONFIG.refetchOnWindowFocus,
    retry: CACHE_CONFIG.retry,
    ...options,
  });
}

export function usePokemonInfiniteQuery(limit: number = 20) {
  return useInfiniteQuery({
    queryKey: QUERY_KEYS.pokemonInfinite,
    queryFn: ({ pageParam = 0 }) => pokemonApi.getPokemonList(limit, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.next) return undefined;
      return allPages.length * limit;
    },
    staleTime: CACHE_CONFIG.staleTime,
    gcTime: CACHE_CONFIG.cacheTime,
    refetchOnWindowFocus: CACHE_CONFIG.refetchOnWindowFocus,
    retry: CACHE_CONFIG.retry,
  });
}

export function usePokemonDetailQuery(
  id: string | number,
  options?: Partial<UseQueryOptions<Pokemon>>
) {
  return useQuery({
    queryKey: QUERY_KEYS.pokemonDetail(id),
    queryFn: () => pokemonApi.getPokemonById(id),
    staleTime: CACHE_CONFIG.staleTime,
    gcTime: CACHE_CONFIG.cacheTime,
    refetchOnWindowFocus: CACHE_CONFIG.refetchOnWindowFocus,
    retry: CACHE_CONFIG.retry,
    enabled: !!id,
    ...options,
  });
}

export function usePokemonPrefetch() {
  const queryClient = useQueryClient();

  const prefetchPokemon = (id: string | number) => {
    queryClient.prefetchQuery({
      queryKey: QUERY_KEYS.pokemonDetail(id),
      queryFn: () => pokemonApi.getPokemonById(id),
      staleTime: CACHE_CONFIG.staleTime,
    });
  };

  return { prefetchPokemon };
}
