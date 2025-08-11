'use client';

import { useState } from 'react';
import type { PokemonCardData } from '../../types/pokemon';

interface PokemonListResponse {
  results: PokemonCardData[];
  count: number;
  next: string | null;
  previous: string | null;
}

interface SimplePokemonListProps {
  initialData: PokemonListResponse;
  initialPage: number;
  limit: number;
  onNavigate?: (path: string) => void;
}

export function SimplePokemonList({
  initialData,
  initialPage,
  limit,
  onNavigate,
}: SimplePokemonListProps) {
  const [currentPage] = useState(initialPage);

  const totalPages = Math.ceil(initialData.count / limit);

  const handlePokemonClick = (id: number) => {
    if (onNavigate) {
      onNavigate(`/pokemon/${id}`);
    } else {
      window.location.href = `/pokemon/${id}`;
    }
  };

  const handlePageChange = (newPage: number) => {
    const url = `/?page=${newPage}`;
    if (onNavigate) {
      onNavigate(url);
    } else {
      window.location.href = url;
    }
  };

  return (
    <div>
      <div className='mb-6'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>
          Pokémon Browser
        </h1>
        <p className='text-gray-600 mb-4'>
          Showing page {currentPage} of {totalPages} ({initialData.count} total
          Pokémon)
        </p>
      </div>

      {/* Pokemon Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8'>
        {initialData.results.map((pokemon) => (
          <div
            key={pokemon.id}
            className='bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow'
            onClick={() => handlePokemonClick(pokemon.id!)}
          >
            <img
              src={
                pokemon.sprite ||
                `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
              }
              alt={pokemon.name}
              className='w-20 h-20 mx-auto mb-2'
              loading='lazy'
            />
            <h3 className='text-center font-medium text-gray-900 capitalize'>
              {pokemon.name}
            </h3>
            <p className='text-center text-sm text-gray-500'>
              #{pokemon.id?.toString().padStart(4, '0')}
            </p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='flex justify-center items-center space-x-2'>
          {currentPage > 1 && (
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              className='px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50'
            >
              Previous
            </button>
          )}

          <span className='px-3 py-2 text-sm text-gray-700'>
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages && (
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              className='px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50'
            >
              Next
            </button>
          )}
        </div>
      )}
    </div>
  );
}
