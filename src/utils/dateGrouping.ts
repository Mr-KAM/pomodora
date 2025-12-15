import { Session } from '../navigation/types';

interface GroupedSessions {
  title: string;
  data: Session[];
}

/**
 * Group sessions by date for SectionList
 */
export const groupSessionsByDate = (sessions: Session[]): GroupedSessions[] => {
  const groups: Map<string, Session[]> = new Map();
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Sort sessions by date descending
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  sortedSessions.forEach((session) => {
    const sessionDate = new Date(session.date);
    let dateKey: string;

    if (isSameDay(sessionDate, today)) {
      dateKey = 'Today';
    } else if (isSameDay(sessionDate, yesterday)) {
      dateKey = 'Yesterday';
    } else {
      dateKey = formatDateHeader(sessionDate);
    }

    if (!groups.has(dateKey)) {
      groups.set(dateKey, []);
    }
    groups.get(dateKey)!.push(session);
  });

  return Array.from(groups.entries()).map(([title, data]) => ({
    title,
    data,
  }));
};

/**
 * Check if two dates are the same day
 */
const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

/**
 * Format date for section header (e.g., "Oct 26")
 */
const formatDateHeader = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Get relative date string
 */
export const getRelativeDateString = (date: Date): string => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (isSameDay(date, today)) {
    return 'Today';
  } else if (isSameDay(date, yesterday)) {
    return 'Yesterday';
  } else {
    return formatDateHeader(date);
  }
};
