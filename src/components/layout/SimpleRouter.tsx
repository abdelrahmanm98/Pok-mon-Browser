'use client';

import { useState, useEffect } from 'react';
import { PokemonListPage, PokemonDetailPage, LoadMorePage } from '../../pages';
import { PageWrapper } from './Container';
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Avatar,
} from '@heroui/react';

interface RouteState {
  page: string;
  params?: Record<string, string>;
}

export function SimpleRouter() {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path);
      parseRoute(path);
    };

    const parseRoute = (path: string) => {
      if (path === '/') {
        setRoute({ page: 'home' });
      } else if (path === '/load-more') {
        setRoute({ page: 'load-more' });
      } else if (path.startsWith('/pokemon/')) {
        const id = path.split('/')[2];
        setRoute({ page: 'detail', params: { id } });
      } else {
        setRoute({ page: 'home' });
      }
    };

    const initialPath = window.location.pathname;
    setCurrentPath(initialPath);
    parseRoute(initialPath);

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', path);
      setCurrentPath(path);
    }

    if (path === '/') {
      setRoute({ page: 'home' });
    } else if (path === '/load-more') {
      setRoute({ page: 'load-more' });
    } else if (path.startsWith('/pokemon/')) {
      const id = path.split('/')[2];
      setRoute({ page: 'detail', params: { id } });
    }
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <PokemonListPage onNavigate={navigate} />;
      case 'load-more':
        return <LoadMorePage onNavigate={navigate} />;
      case 'detail':
        return (
          <PokemonDetailPage
            id={route.params?.id || '1'}
            onNavigate={navigate}
          />
        );
      default:
        return <PokemonListPage onNavigate={navigate} />;
    }
  };

  return (
    <PageWrapper>
      <SimpleNavigation currentPath={currentPath} onNavigate={navigate} />
      {renderPage()}
    </PageWrapper>
  );
}

interface SimpleNavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

function SimpleNavigation({ currentPath, onNavigate }: SimpleNavigationProps) {
  const navItems = [
    { path: '/', label: 'Pagination View', exact: true },
    { path: '/load-more', label: 'Load More View', exact: true },
  ];

  const isActive = (path: string, exact: boolean = false) => {
    if (exact) {
      return currentPath === path;
    }
    return currentPath.startsWith(path);
  };

  return (
    <Navbar maxWidth='xl' className='border-b border-divider' isBordered>
      <NavbarBrand>
        <Button
          isIconOnly
          variant='light'
          color='primary'
          onClick={() => onNavigate('/')}
          className='mr-2'
        >
          <Avatar
            size='sm'
            name='P'
            classNames={{
              base: 'bg-gradient-to-br from-blue-500 to-purple-600',
              name: 'text-white font-bold',
            }}
          />
        </Button>
        <button
          onClick={() => onNavigate('/')}
          className='font-bold text-xl text-primary hover:text-primary-600 transition-colors'
        >
          <span className='hidden sm:block'>Pokémon Browser</span>
          <span className='sm:hidden'>Pokémon</span>
        </button>
      </NavbarBrand>

      <NavbarContent justify='end' className='gap-2'>
        {navItems.map((item) => (
          <NavbarItem key={item.path}>
            <Button
              onClick={() => onNavigate(item.path)}
              variant={isActive(item.path, item.exact) ? 'solid' : 'light'}
              color={isActive(item.path, item.exact) ? 'primary' : 'default'}
              size='sm'
              className='font-medium'
            >
              <span className='hidden sm:block'>{item.label}</span>
              <span className='sm:hidden'>
                {item.path === '/' ? 'Pages' : 'Load More'}
              </span>
            </Button>
          </NavbarItem>
        ))}
      </NavbarContent>
    </Navbar>
  );
}
