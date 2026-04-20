import { format, parseISO } from 'date-fns';

export const formatDate = (dateString) => {
  if (!dateString) return '';
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy');
  } catch (e) {
    return dateString;
  }
};

export const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};
