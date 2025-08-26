/* Analytics utilities */
import { Logger } from 'src/utils/logger';

// Track event
export function trackEvent(event: string, data: object): void {
  try {
    // Example: Send event to Google Analytics
    window.gtag('event', event, data);
  } catch (error) {
    Logger.error('Error in trackEvent:', error);
    throw error;
  }
}

// Initialize analytics
export function initializeAnalytics(trackingId: string): void {
  try {
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', trackingId);
  } catch (error) {
    Logger.error('Error in initializeAnalytics:', error);
    throw error;
  }
}