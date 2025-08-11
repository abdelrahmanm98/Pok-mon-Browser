import { PokemonListServer } from '../components/pokemon/PokemonListServer';

interface PokemonListPageServerProps {
  searchParams?: {
    page?: string;
    limit?: string;
  };
}

export function PokemonListPageServer({
  searchParams = {},
}: PokemonListPageServerProps) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 20;

  const validPage = Math.max(1, isNaN(page) ? 1 : page);
  const validLimit = Math.min(50, Math.max(10, isNaN(limit) ? 20 : limit));

  return <PokemonListServer page={validPage} limit={validLimit} />;
}
