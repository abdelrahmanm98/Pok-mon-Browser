import './index.css';
import { AppRouter } from './components/layout/AppRouter';

interface RootProps {
  url?: string;
}

export function Root({ url }: RootProps) {
  const getPageTitle = (url?: string) => {
    if (!url) return 'Pokémon Browser - React 19 + RSC';

    const urlObj = new URL(url, 'http://localhost:3000');
    const pathname = urlObj.pathname;

    if (pathname.startsWith('/pokemon/')) {
      const id = pathname.split('/')[2];
      return `Pokémon #${id} - Pokémon Browser`;
    } else if (pathname === '/load-more') {
      return 'Load More - Pokémon Browser';
    }

    return 'Pokémon Browser - React 19 + RSC';
  };

  return (
    <html lang='en'>
      <head>
        <meta charSet='UTF-8' />
        <link rel='icon' type='image/svg+xml' href='/vite.svg' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <title>{getPageTitle(url)}</title>
        <meta
          name='description'
          content='Browse and explore Pokémon with React 19 Server Components'
        />
      </head>
      <body suppressHydrationWarning={true}>
        <AppRouter url={url} />
      </body>
    </html>
  );
}
