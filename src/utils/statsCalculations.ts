import { Session, SessionCategory } from '../navigation/types';

export interface DailyStats {
  completedPomodoros: number;
  totalTime: number; // in minutes
  bestCategory: SessionCategory | null;
}

export interface WeeklyStats {
  totalPomodoros: number;
  focusTime: number; // in minutes
  streak: number;
  dailyAverage: number;
  pomodorosByDay: number[];
  categoryDistribution: Record<SessionCategory, number>;
}

/**
 * Calculate daily summary statistics
 */
export const calculateDailyStats = (sessions: Session[]): DailyStats => {
  const today = new Date();
  const todaySessions = sessions.filter((s) => {
    const sessionDate = new Date(s.date);
    return (
      sessionDate.getFullYear() === today.getFullYear() &&
      sessionDate.getMonth() === today.getMonth() &&
      sessionDate.getDate() === today.getDate() &&
      s.status === 'completed'
    );
  });

  const completedPomodoros = todaySessions.reduce(
    (sum, s) => sum + s.pomodorosCompleted,
    0
  );

  const totalTime = todaySessions.reduce((sum, s) => sum + s.duration, 0);

  // Calculate best category
  const categoryCount: Record<SessionCategory, number> = {
    work: 0,
    study: 0,
    sport: 0,
    other: 0,
  };

  todaySessions.forEach((s) => {
    categoryCount[s.category] += s.pomodorosCompleted;
  });

  const bestCategory = Object.entries(categoryCount).reduce(
    (best, [category, count]) => {
      if (count > (best.count || 0)) {
        return { category: category as SessionCategory, count };
      }
      return best;
    },
    { category: null as SessionCategory | null, count: 0 }
  ).category;

  return {
    completedPomodoros,
    totalTime,
    bestCategory,
  };
};

/**
 * Calculate weekly statistics
 */
export const calculateWeeklyStats = (sessions: Session[]): WeeklyStats => {
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const weekSessions = sessions.filter((s) => {
    const sessionDate = new Date(s.date);
    return sessionDate >= weekAgo && s.status === 'completed';
  });

  const totalPomodoros = weekSessions.reduce(
    (sum, s) => sum + s.pomodorosCompleted,
    0
  );

  const focusTime = weekSessions.reduce((sum, s) => sum + s.duration, 0);

  // Calculate streak (consecutive days with at least one completed pomodoro)
  const streak = calculateStreak(sessions);

  const dailyAverage = Math.round(totalPomodoros / 7);

  // Pomodoros by day of week (Mon-Sun)
  const pomodorosByDay = calculatePomodorosByDay(weekSessions);

  // Category distribution
  const categoryDistribution = calculateCategoryDistribution(weekSessions);

  return {
    totalPomodoros,
    focusTime,
    streak,
    dailyAverage,
    pomodorosByDay,
    categoryDistribution,
  };
};

/**
 * Calculate streak of consecutive days
 */
const calculateStreak = (sessions: Session[]): number => {
  const completedSessions = sessions.filter((s) => s.status === 'completed');
  if (completedSessions.length === 0) return 0;

  // Get unique dates with completed sessions
  const dates = new Set<string>();
  completedSessions.forEach((s) => {
    const date = new Date(s.date);
    dates.add(`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`);
  });

  // Count consecutive days from today
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateKey = `${checkDate.getFullYear()}-${checkDate.getMonth()}-${checkDate.getDate()}`;
    
    if (dates.has(dateKey)) {
      streak++;
    } else if (i > 0) {
      // Allow missing today
      break;
    }
  }

  return streak;
};

/**
 * Calculate pomodoros by day of week
 */
const calculatePomodorosByDay = (sessions: Session[]): number[] => {
  const byDay = [0, 0, 0, 0, 0, 0, 0]; // Mon-Sun

  sessions.forEach((s) => {
    const date = new Date(s.date);
    const dayIndex = (date.getDay() + 6) % 7; // Convert to Mon=0
    byDay[dayIndex] += s.pomodorosCompleted;
  });

  return byDay;
};

/**
 * Calculate category distribution
 */
const calculateCategoryDistribution = (
  sessions: Session[]
): Record<SessionCategory, number> => {
  const distribution: Record<SessionCategory, number> = {
    work: 0,
    study: 0,
    sport: 0,
    other: 0,
  };

  const total = sessions.reduce((sum, s) => sum + s.pomodorosCompleted, 0);

  sessions.forEach((s) => {
    distribution[s.category] += s.pomodorosCompleted;
  });

  // Convert to percentages
  if (total > 0) {
    Object.keys(distribution).forEach((key) => {
      distribution[key as SessionCategory] = Math.round(
        (distribution[key as SessionCategory] / total) * 100
      );
    });
  }

  return distribution;
};

/**
 * Find best day of the week
 */
export const findBestDay = (pomodorosByDay: number[]): { day: string; count: number } => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  let maxIndex = 0;
  let maxCount = pomodorosByDay[0];

  pomodorosByDay.forEach((count, index) => {
    if (count > maxCount) {
      maxCount = count;
      maxIndex = index;
    }
  });

  return { day: days[maxIndex], count: maxCount };
};

/**
 * Find most productive category
 */
export const findMostProductiveCategory = (
  distribution: Record<SessionCategory, number>
): SessionCategory => {
  return Object.entries(distribution).reduce(
    (best, [category, percentage]) => {
      if (percentage > (distribution[best] || 0)) {
        return category as SessionCategory;
      }
      return best;
    },
    'work' as SessionCategory
  );
};
