/* Phone utilities */
import { Logger } from 'src/utils/logger';

// Validate phone number format
export function isValidPhoneNumber(phone: string): boolean {
  try {
    const re = /^\+?[1-9]\d{1,14}$/;
    return re.test(phone);
  } catch (error) {
    Logger.error('Error in isValidPhoneNumber:', error);
    throw error;
  }
}

// Format phone number
export function formatPhoneNumber(phone: string): string {
  try {
    if (!isValidPhoneNumber(phone)) {
      throw new Error('Invalid phone number format');
    }
    // Example: International format
    return phone.replace(/(\d{1,4})(\d{3})(\d{3})(\d{4})/, '+$1-$2-$3-$4');
  } catch (error) {
    Logger.error('Error in formatPhoneNumber:', error);
    throw error;
  }
}