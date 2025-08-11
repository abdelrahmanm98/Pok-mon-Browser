export * from './api';
export * from './ui';

export const APP_CONFIG = {
  name: 'Pokémon Browser',
  description: 'A modern Pokémon browser built with React 19 and RSC',
  version: '1.0.0',
  author: 'Pokemon Browser Team',
  repository: 'https://github.com/pokemon-browser/pokemon-browser',
} as const;

export const FEATURES = {
  infiniteScroll: true,
  pagination: true,
  search: true,
  favorites: false,
  typeFilters: true,
  darkMode: false,
} as const;
