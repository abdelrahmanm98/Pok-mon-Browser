export const BREAKPOINTS = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;

export const GRID_COLUMNS = {
  mobile: 1,
  tablet: 3,
  desktop: 5,
  wide: 6,
} as const;

export const POKEMON_CARD_SIZES = {
  mobile: 'min-w-[160px]',
  tablet: 'min-w-[200px]',
  desktop: 'min-w-[240px]',
} as const;

export const LOADING_SKELETON_ROWS = {
  mobile: 6,
  tablet: 9,
  desktop: 15,
} as const;

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 200,
  slow: 300,
} as const;

export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
} as const;
