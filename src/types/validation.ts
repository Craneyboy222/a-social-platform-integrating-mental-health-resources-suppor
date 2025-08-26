/* Validation types */

/**
 * Validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validation function type
 */
export type Validator<T> = (data: T) => ValidationResult;
