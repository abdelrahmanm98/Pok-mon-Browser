import { PokemonDetailServer } from '../components/pokemon/PokemonDetailServer';

interface PokemonDetailPageServerProps {
  id: string;
}

export function PokemonDetailPageServer({ id }: PokemonDetailPageServerProps) {
  return <PokemonDetailServer id={id} />;
}