import { PokemonListPageServer } from '../../pages/PokemonListPageServer';
import { PokemonDetailPageServer } from '../../pages/PokemonDetailPageServer';
import { LoadMorePage } from '../../pages/LoadMorePage';
import { pokemonApi } from '../../services/pokemonApi';
import { PokemonDetailClient } from '../pokemon/PokemonDetailClient';
import type { Pokemon } from '../../types/pokemon';

function parseRoute(url: string) {
  const urlObj = new URL(url, 'http://localhost:3000');
  const pathname = urlObj.pathname;
  const searchParams = Object.fromEntries(urlObj.searchParams);

  const routes = [
    { path: '/pokemon/:id', exact: false },
    { path: '/load-more', exact: true },
    { path: '/', exact: true },
  ];

  for (const route of routes) {
    if (route.path.includes(':id')) {
      const match = pathname.match(/^\/pokemon\/(.+)$/);
      if (match) {
        return { type: 'pokemon', params: { id: match[1] } };
      }
    } else if (route.exact && pathname === route.path) {
      if (pathname === '/') {
        return {
          type: 'home',
          params: { page: parseInt(searchParams.page || '1') },
        };
      }
      if (pathname === '/load-more') {
        return { type: 'load-more', params: {} };
      }
    }
  }

  return { type: 'home', params: { page: 1 } };
}

interface AppRouterServerProps {
  url?: string;
  initialData?: Pokemon | null;
}

export function AppRouterServer({ url, initialData }: AppRouterServerProps) {
  const route = parseRoute(url || '/');

  const renderRoute = () => {
    switch (route.type) {
      case 'home':
        return (
          <PokemonListPageServer 
            searchParams={{ page: route.params.page.toString() }} 
          />
        );

      case 'load-more':
        return (
          <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
            <h2 className='text-xl font-semibold'>Load More Page</h2>
            <p className='text-gray-600'>This page requires client-side rendering.</p>
            <a href='/' className='text-blue-600 hover:underline'>
              Go back home
            </a>
          </div>
        );

      case 'pokemon':
        if (initialData) {
          return (
            <div className="max-w-4xl mx-auto px-4 py-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <img 
                      src={initialData.sprites?.other?.['official-artwork']?.front_default || initialData.sprites?.front_default}
                      alt={initialData.name}
                      className="w-64 h-64 mx-auto object-contain"
                    />
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-4xl font-bold capitalize text-gray-800 mb-2">{initialData.name}</h1>
                      <div className="flex gap-2">
                        {initialData.types?.map((type, index) => (
                          <span key={index} className="px-3 py-1 rounded-full text-sm font-medium text-white bg-blue-500 capitalize">
                            {type.type.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-gray-700 mb-2">Height</h3>
                        <p className="text-2xl font-bold text-gray-900">{(initialData.height / 10).toFixed(1)} m</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-gray-700 mb-2">Weight</h3>
                        <p className="text-2xl font-bold text-gray-900">{(initialData.weight / 10).toFixed(1)} kg</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-3">Stats</h3>
                      <div className="space-y-2">
                        {initialData.stats?.map((stat, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="capitalize text-gray-600">{stat.stat.name.replace('-', ' ')}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-500 h-2 rounded-full" 
                                  style={{ width: `${Math.min(stat.base_stat / 255 * 100, 100)}%` }}
                                ></div>
                              </div>
                              <span className="font-medium text-gray-900 w-8 text-right">{stat.base_stat}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <a href="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                      ← Back to List
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        } else {
          return (
            <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
              <h2 className='text-xl font-semibold'>
                Pokémon Not Found
              </h2>
              <p className='text-gray-600 text-center max-w-md'>
                Unable to fetch Pokémon data for ID: {route.params.id}. The Pokémon might not exist
                or there was a server error.
              </p>
              <a
                href='/'
                className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
              >
                Back to List
              </a>
            </div>
          );
        }

      default:
        return (
          <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
            <h2 className='text-xl font-semibold'>404 - Page Not Found</h2>
            <a href='/' className='text-blue-600 hover:underline'>
              Go back home
            </a>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple SSR-compatible navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <a href="/" className="flex items-center space-x-2 text-xl font-bold text-blue-600">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <span>Pokémon Browser</span>
            </a>
            <div className="flex items-center space-x-4">
              <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
              <a href="/load-more" className="text-gray-600 hover:text-gray-900">Load More</a>
            </div>
          </div>
        </div>
      </nav>
      <div className="container mx-auto py-8">
        {renderRoute()}
      </div>
    </div>
  );
}