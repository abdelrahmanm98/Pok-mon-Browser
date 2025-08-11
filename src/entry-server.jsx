import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { pokemonApi } from './services/pokemonApi';

/**
 * @param {string} url
 */
export async function render(url) {
  let initialData = null;
  let head = '';

  const pokemonMatch = url.match(/^\/pokemon\/(\d+)$/);

  if (pokemonMatch) {
    try {
      const pokemonId = pokemonMatch[1];
      initialData = await pokemonApi.getPokemonById(pokemonId);

      if (initialData) {
        head = `
          <title>${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          } - Pokémon Browser</title>
          <meta name="description" content="Learn about ${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          }, a ${initialData.types
          ?.map((t) => t.type.name)
          .join('/')}-type Pokémon. Height: ${
          initialData.height / 10
        }m, Weight: ${initialData.weight / 10}kg." />
          <meta property="og:title" content="${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          } - Pokémon Browser" />
          <meta property="og:description" content="Learn about ${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          }, a ${initialData.types
          ?.map((t) => t.type.name)
          .join('/')}-type Pokémon." />
          <meta property="og:image" content="${
            initialData.sprites?.other?.['official-artwork']?.front_default ||
            initialData.sprites?.front_default
          }" />
          <meta property="og:url" content="https://pokemon-browser-one.vercel.app/pokemon/${pokemonId}" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          } - Pokémon Browser" />
          <meta name="twitter:description" content="Learn about ${
            initialData.name.charAt(0).toUpperCase() + initialData.name.slice(1)
          }, a ${initialData.types
          ?.map((t) => t.type.name)
          .join('/')}-type Pokémon." />
          <meta name="twitter:image" content="${
            initialData.sprites?.other?.['official-artwork']?.front_default ||
            initialData.sprites?.front_default
          }" />
        `;
      }
    } catch (error) {
      console.error('Failed to fetch Pokemon data for SSR:', error);
    }
  } else if (url === '/' || url.startsWith('/?page=')) {
    head = `
      <title>Pokémon Browser - Explore All Pokémon</title>
      <meta name="description" content="Browse and explore all Pokémon with detailed information, stats, and images. Built with React 19 and Server-Side Rendering for optimal performance." />
      <meta property="og:title" content="Pokémon Browser - Explore All Pokémon" />
      <meta property="og:description" content="Browse and explore all Pokémon with detailed information, stats, and images." />
      <meta property="og:url" content="https://pokemon-browser-one.vercel.app/" />
    `;
  } else if (url === '/load-more') {
    head = `
      <title>Load More Pokémon - Pokémon Browser</title>
      <meta name="description" content="Load more Pokémon with infinite scroll pagination. Discover new Pokémon as you scroll through our comprehensive database." />
    `;
  }

  const html = renderToString(
    <StrictMode>
      <App url={url} initialData={initialData} />
    </StrictMode>
  );

  return { html, head };
}
