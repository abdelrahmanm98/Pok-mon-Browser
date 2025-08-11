'use client';

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Avatar,
} from '../ui/HeroUICompat';

interface NavigationProps {
  currentPath?: string;
}

export function Navigation({ currentPath = '/' }: NavigationProps) {

  return (
    <Navbar maxWidth='xl' isBordered>
      <NavbarBrand className='gap-3'>
        <a href='/'>
          <Button
            isIconOnly
            variant='light'
            color='primary'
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
        </a>
        <a
          href='/'
          className='font-bold text-xl text-gray-800 hover:text-blue-600 transition-colors'
        >
          <span className='hidden sm:block'>Pokémon Browser</span>
          <span className='sm:hidden'>Pokémon</span>
        </a>
      </NavbarBrand>

      <NavbarContent justify='end'>
        <NavbarItem>
          <Button
            as='a'
            href='/'
            variant={currentPath === '/' ? 'solid' : 'light'}
            color='default'
            size='sm'
            className={`font-medium ${currentPath === '/' ? 'bg-black text-white' : ''}`}
          >
            <span className='hidden sm:block'>Pagination View</span>
            <span className='sm:hidden'>Pages</span>
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button
            as='a'
            href='/load-more'
            variant={currentPath === '/load-more' ? 'solid' : 'light'}
            color='default'
            size='sm'
            className={`font-medium ${currentPath === '/load-more' ? 'bg-black text-white' : ''}`}
          >
            <span className='hidden sm:block'>Load More View</span>
            <span className='sm:hidden'>Load More</span>
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
