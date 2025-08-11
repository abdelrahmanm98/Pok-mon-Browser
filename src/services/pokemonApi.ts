import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';
import type {
  Pokemon,
  PokemonListResponse,
  PokemonSummary,
} from '../types/pokemon';
import { transformPokemonSummary } from '../utils/pokemon';

async function apiRequest<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`API request failed: ${error.message}`);
    }
    throw new Error('An unknown error occurred');
  }
}

export const pokemonApi = {
  async getPokemonList(
    limit: number = 20,
    offset: number = 0
  ): Promise<PokemonListResponse> {
    const endpoint = API_ENDPOINTS.pokemonList(limit, offset);
    const response = await apiRequest<PokemonListResponse>(endpoint);

    return {
      ...response,
      results: response.results.map(transformPokemonSummary),
    };
  },

  async getPokemonById(id: string | number): Promise<Pokemon> {
    const endpoint = API_ENDPOINTS.pokemonById(id);
    return apiRequest<Pokemon>(endpoint);
  },

  async getPokemonBatch(ids: (string | number)[]): Promise<Pokemon[]> {
    const promises = ids.map((id) => this.getPokemonById(id));
    const results = await Promise.allSettled(promises);

    return results
      .filter(
        (result): result is PromiseFulfilledResult<Pokemon> =>
          result.status === 'fulfilled'
      )
      .map((result) => result.value);
  },

  async getPokemonListWithDetails(
    limit: number = 20,
    offset: number = 0
  ): Promise<{
    pokemonList: Pokemon[];
    count: number;
    next: string | null;
    previous: string | null;
  }> {
    const listResponse = await this.getPokemonList(limit, offset);

    const ids = listResponse.results.map((pokemon) => pokemon.id!);
    const pokemonDetails = await this.getPokemonBatch(ids);

    return {
      pokemonList: pokemonDetails,
      count: listResponse.count,
      next: listResponse.next,
      previous: listResponse.previous,
    };
  },
};
