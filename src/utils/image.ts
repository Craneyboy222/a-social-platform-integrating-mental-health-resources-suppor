/* Image utilities */
import { Logger } from 'src/utils/logger';

// Load image from URL
export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    try {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(img);
      img.onerror = (error) => {
        Logger.error('Error loading image:', error);
        reject(error);
      };
    } catch (error) {
      Logger.error('Error in loadImage:', error);
      reject(error);
    }
  });
}

// Resize image
export function resizeImage(img: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');
    ctx.drawImage(img, 0, 0, width, height);
    return canvas;
  } catch (error) {
    Logger.error('Error in resizeImage:', error);
    throw error;
  }
}