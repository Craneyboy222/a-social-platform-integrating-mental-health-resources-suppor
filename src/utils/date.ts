import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, dateFormat: string): string => {
  return format(date, dateFormat);
};

export const parseDate = (dateString: string): Date => {
  return parseISO(dateString);
};