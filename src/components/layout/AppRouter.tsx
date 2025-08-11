import { Suspense } from 'react';
import { PokemonListPage } from '../../pages/PokemonListPage';
import { PokemonDetailPage } from '../../pages/PokemonDetailPage';
import { LoadMorePage } from '../../pages/LoadMorePage';
import { Navigation } from './Navigation';
import { PageWrapper } from './Container';
import { QueryProvider } from './QueryProvider';
import { Spinner } from '../ui/HeroUICompat';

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

interface AppRouterProps {
  url?: string;
}

export function AppRouter({ url }: AppRouterProps) {
  const route = parseRoute(url || '/');

  const handleNavigate = (path: string) => {
    window.location.href = path;
  };

  const renderRoute = () => {
    switch (route.type) {
      case 'home':
        return (
          <Suspense
            fallback={
              <div className='flex justify-center items-center min-h-[400px]'>
                <Spinner size='lg' color='primary' />
              </div>
            }
          >
            <PokemonListPage onNavigate={handleNavigate} />
          </Suspense>
        );

      case 'load-more':
        return <LoadMorePage />;

      case 'pokemon':
        return (
          <Suspense
            fallback={
              <div className='flex justify-center items-center min-h-[400px]'>
                <Spinner size='lg' color='primary' />
              </div>
            }
          >
            <PokemonDetailPage id={route.params.id} onNavigate={handleNavigate} />
          </Suspense>
        );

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
    <QueryProvider>
      <PageWrapper>
        <Navigation
          currentPath={new URL(url || '/', 'http://localhost:3000').pathname}
        />
        {renderRoute()}
      </PageWrapper>
    </QueryProvider>
  );
}
