import { Session } from '../navigation/types';

/**
 * Mock session data for development
 */
export const mockSessions: Session[] = [
  {
    id: '1',
    title: 'Project Planning',
    category: 'work',
    duration: 25,
    date: new Date(),
    status: 'completed',
    pomodorosCompleted: 1,
    pomodorosTotal: 4,
    tags: ['Important'],
  },
  {
    id: '2',
    title: 'Read Chapter 4',
    category: 'study',
    duration: 25,
    date: new Date(),
    status: 'completed',
    pomodorosCompleted: 1,
    pomodorosTotal: 2,
    tags: ['Book'],
  },
  {
    id: '3',
    title: 'Morning Workout',
    category: 'sport',
    duration: 20,
    date: new Date(),
    status: 'completed',
    pomodorosCompleted: 1,
    pomodorosTotal: 1,
    tags: ['Fitness'],
  },
  {
    id: '4',
    title: 'Email Response',
    category: 'other',
    duration: 15,
    date: new Date(),
    status: 'interrupted',
    pomodorosCompleted: 0,
    pomodorosTotal: 1,
  },
  {
    id: '5',
    title: 'Writing Report',
    category: 'work',
    duration: 25,
    date: new Date(),
    status: 'completed',
    pomodorosCompleted: 3,
    pomodorosTotal: 4,
  },
  // Yesterday's sessions
  {
    id: '6',
    title: 'Project Planning',
    category: 'work',
    duration: 25,
    date: new Date(Date.now() - 86400000), // yesterday
    status: 'completed',
    pomodorosCompleted: 2,
    pomodorosTotal: 4,
    tags: ['Important'],
  },
  {
    id: '7',
    title: 'Reading',
    category: 'study',
    duration: 50,
    date: new Date(Date.now() - 86400000),
    status: 'completed',
    pomodorosCompleted: 2,
    pomodorosTotal: 2,
    tags: ['Book'],
  },
  {
    id: '8',
    title: 'Gym',
    category: 'sport',
    duration: 45,
    date: new Date(Date.now() - 86400000),
    status: 'completed',
    pomodorosCompleted: 2,
    pomodorosTotal: 2,
    tags: ['Fitness'],
  },
  // Older sessions for statistics
  ...generateOlderSessions(),
];

function generateOlderSessions(): Session[] {
  const sessions: Session[] = [];
  const categories: Session['category'][] = ['work', 'study', 'sport', 'other'];
  const titles = {
    work: ['Code Review', 'Meeting Prep', 'Documentation', 'Bug Fixing'],
    study: ['Online Course', 'Research', 'Practice Problems', 'Reading'],
    sport: ['Running', 'Stretching', 'Yoga', 'Workout'],
    other: ['Admin Tasks', 'Organizing', 'Planning', 'Learning'],
  };

  for (let i = 2; i < 14; i++) {
    const date = new Date(Date.now() - i * 86400000);
    const numSessions = Math.floor(Math.random() * 4) + 2;

    for (let j = 0; j < numSessions; j++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const title = titles[category][Math.floor(Math.random() * titles[category].length)];
      const pomodorosTotal = Math.floor(Math.random() * 4) + 1;
      const pomodorosCompleted = Math.floor(Math.random() * pomodorosTotal) + 1;

      sessions.push({
        id: `old-${i}-${j}`,
        title,
        category,
        duration: 25 * pomodorosCompleted,
        date,
        status: Math.random() > 0.1 ? 'completed' : 'interrupted',
        pomodorosCompleted,
        pomodorosTotal,
      });
    }
  }

  return sessions;
}

/**
 * Category configuration
 */
export const categoryConfig = {
  work: {
    label: 'Work',
    icon: '💼',
    color: '#5B9BD5',
    bgColor: '#E8F4FD',
  },
  study: {
    label: 'Study',
    icon: '📖',
    color: '#A855F7',
    bgColor: '#F3E8FF',
  },
  sport: {
    label: 'Sport',
    icon: '💪',
    color: '#22C55E',
    bgColor: '#DCFCE7',
  },
  other: {
    label: 'Other',
    icon: '🏷️',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
  },
};

/**
 * Duration presets
 */
export const durationPresets = [15, 25, 30, 45, 60];
