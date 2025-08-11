import { Button } from './Button';
import { useEffect, useState } from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  showPageNumbers?: boolean;
  maxPageNumbers?: number;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
  showPageNumbers = true,
  maxPageNumbers = 7,
}: PaginationProps) {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isMediumScreen, setIsMediumScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsSmallScreen(width >= 200 && width < 500);
      setIsMediumScreen(width >= 500 && width < 900);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const effectiveMaxPageNumbers = isSmallScreen
    ? 2
    : isMediumScreen
    ? 4
    : maxPageNumbers;

  const hasNext = currentPage < totalPages;
  const hasPrevious = currentPage > 1;

  const getPaginationItems = () => {
    const items = [];

    if (isSmallScreen && totalPages > 4) {
      items.push({ type: 'page', value: 1 });

      let middlePages = [];

      if (currentPage <= 2) {
        middlePages = [2, 3];
      } else if (currentPage >= totalPages - 1) {
        middlePages = [totalPages - 2, totalPages - 1];
      } else {
        middlePages = [currentPage, currentPage + 1];
      }

      if (middlePages[0] > 2) {
        items.push({ type: 'ellipsis', value: '...' });
      }

      middlePages.forEach((page) => {
        if (page !== 1 && page !== totalPages && page <= totalPages) {
          items.push({ type: 'page', value: page });
        }
      });

      if (middlePages[middlePages.length - 1] < totalPages - 1) {
        items.push({ type: 'ellipsis', value: '...' });
      }

      if (totalPages > 1) {
        items.push({ type: 'page', value: totalPages });
      }

      return items;
    }

    items.push({ type: 'page', value: 1 });

    if (!isSmallScreen && !isMediumScreen) {
      const maxVisible = 9;

      if (totalPages <= maxVisible) {
        for (let i = 2; i <= totalPages; i++) {
          items.push({ type: 'page', value: i });
        }
        return items;
      }

      const rangeSize = 3;
      const showEllipsisStart = currentPage > 5;
      const showEllipsisEnd = currentPage < totalPages - 4;

      if (showEllipsisStart) {
        items.push({ type: 'ellipsis', value: '...' });
      }

      let start = Math.max(2, currentPage - rangeSize);
      let end = Math.min(totalPages - 1, currentPage + rangeSize);

      if (currentPage <= 5) {
        start = 2;
        end = Math.min(7, totalPages - 1);
      } else if (currentPage >= totalPages - 4) {
        start = Math.max(2, totalPages - 6);
        end = totalPages - 1;
      }

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          items.push({ type: 'page', value: i });
        }
      }

      if (showEllipsisEnd) {
        items.push({ type: 'ellipsis', value: '...' });
      }
    } else {
      const maxVisible = isMediumScreen ? 5 : 7;

      if (totalPages <= maxVisible) {
        for (let i = 2; i <= totalPages; i++) {
          items.push({ type: 'page', value: i });
        }
        return items;
      }

      const showEllipsisStart = currentPage > 4;
      const showEllipsisEnd = currentPage < totalPages - 3;

      if (showEllipsisStart) {
        items.push({ type: 'ellipsis', value: '...' });
      }

      const rangeSize = 1;
      let start = Math.max(2, currentPage - rangeSize);
      let end = Math.min(totalPages - 1, currentPage + rangeSize);

      if (currentPage <= 3) {
        start = 2;
        end = Math.min(4, totalPages - 1);
      } else if (currentPage >= totalPages - 2) {
        start = Math.max(2, totalPages - 3);
        end = totalPages - 1;
      }

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          items.push({ type: 'page', value: i });
        }
      }

      if (showEllipsisEnd) {
        items.push({ type: 'ellipsis', value: '...' });
      }
    }

    if (totalPages > 1) {
      items.push({ type: 'page', value: totalPages });
    }

    return items;
  };

  const paginationItems = getPaginationItems();

  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`}>
      <Button
        variant='outline'
        size='sm'
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrevious}
        aria-label='Previous page'
        className='!min-h-9'
      >
        <svg
          className='w-4 h-4'
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M15 19l-7-7 7-7'
          />
        </svg>
        <span className='hidden sm:block'>Previous</span>
      </Button>

      {showPageNumbers && (
        <div className='flex items-center space-x-1'>
          {paginationItems.map((item, index) => (
            <div key={index}>
              {item.type === 'page' ? (
                <PageButton
                  page={item.value}
                  currentPage={currentPage}
                  onClick={onPageChange}
                />
              ) : (
                <span className='px-2 py-2 text-gray-500 text-sm'>
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <Button
        variant='outline'
        size='sm'
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNext}
        aria-label='Next page'
        className='!min-h-9'
      >
        <span className='hidden sm:block'>Next</span>
        <svg
          className='w-4 h-4'
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 5l7 7-7 7'
          />
        </svg>
      </Button>
    </div>
  );
}

interface PageButtonProps {
  page: number;
  currentPage: number;
  onClick: (page: number) => void;
}

function PageButton({ page, currentPage, onClick }: PageButtonProps) {
  const isActive = page === currentPage;

  return (
    <button
      onClick={() => onClick(page)}
      className={`
        px-3 py-2 text-sm font-medium rounded-md transition-colors
        ${
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100 border border-gray-300'
        }
      `}
      aria-label={`Go to page ${page}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {page}
    </button>
  );
}

interface PaginationInfoProps {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  itemsPerPage?: number;
  className?: string;
}

export function PaginationInfo({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  className = '',
}: PaginationInfoProps) {
  const getDisplayText = () => {
    if (totalItems && itemsPerPage) {
      const startItem = (currentPage - 1) * itemsPerPage + 1;
      const endItem = Math.min(currentPage * itemsPerPage, totalItems);
      return `Showing ${startItem}-${endItem} of ${totalItems} Pokémon`;
    }
    return `Page ${currentPage} of ${totalPages}`;
  };

  return (
    <div className={`text-sm text-gray-600 text-center ${className}`}>
      {getDisplayText()}
    </div>
  );
}
