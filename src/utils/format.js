import { format } from 'date-fns';

export const formatDate = (dateString, formatStr = 'PPP') => {
  if (!dateString) return '';
  return format(new Date(dateString), formatStr);
};

export const formatTime = (timeString) => {
  if (!timeString) return '';
  // Assumes timeString is in HH:mm format
  const [hours, minutes] = timeString.split(':');
  const d = new Date();
  d.setHours(parseInt(hours, 10));
  d.setMinutes(parseInt(minutes, 10));
  return format(d, 'p');
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};
