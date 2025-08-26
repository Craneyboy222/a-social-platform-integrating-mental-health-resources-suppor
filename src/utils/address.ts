/* Address utilities */
import { Logger } from 'src/utils/logger';

// Validate postal code format
export function isValidPostalCode(postalCode: string, countryCode: string): boolean {
  try {
    const postalCodePatterns: { [key: string]: RegExp } = {
      US: /^\d{5}(-\d{4})?$/,
      CA: /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/
      // Add more country patterns as needed
    };
    const pattern = postalCodePatterns[countryCode];
    if (!pattern) {
      throw new Error('Unsupported country code');
    }
    return pattern.test(postalCode);
  } catch (error) {
    Logger.error('Error in isValidPostalCode:', error);
    throw error;
  }
}

// Format address
export function formatAddress(address: { street: string; city: string; state: string; postalCode: string; }): string {
  try {
    return `${address.street}, ${address.city}, ${address.state}, ${address.postalCode}`;
  } catch (error) {
    Logger.error('Error in formatAddress:', error);
    throw error;
  }
}