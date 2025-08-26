/* API types */

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}

/**
 * Pagination information for API responses
 */
export interface Pagination {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}

/**
 * API error response
 */
export interface ApiError {
  message: string;
  status: number;
  details?: string;
}
