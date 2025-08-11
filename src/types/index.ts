export * from './pokemon';

export interface LoadingState {
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface RouteParams {
  id?: string;
  page?: string;
}
