/* Color utilities */
import { Logger } from 'src/utils/logger';

// Convert hex color to RGB
export function hexToRgb(hex: string): string {
  try {
    if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
      throw new Error('Invalid HEX color');
    }
    let c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    const rgb = parseInt(c.join(''), 16);
    return `rgb(${(rgb >> 16) & 255}, ${(rgb >> 8) & 255}, ${rgb & 255})`;
  } catch (error) {
    Logger.error('Error in hexToRgb:', error);
    throw error;
  }
}

// Generate a random color
export function getRandomColor(): string {
  try {
    return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  } catch (error) {
    Logger.error('Error in getRandomColor:', error);
    throw error;
  }
}