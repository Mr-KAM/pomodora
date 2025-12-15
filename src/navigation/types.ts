/**
 * Navigation Type Definitions
 * 
 * Centralized navigation types for type-safe navigation
 */

export type RootStackParamList = {
  MainTabs: undefined;
  SessionRunning: { sessionId: string };
  EndOfSession: { sessionId: string };
  NewSession: undefined;
  AdvancedFilter: undefined;
};

export type BottomTabsParamList = {
  Dashboard: undefined;
  Sessions: undefined;
  Statistics: undefined;
  Settings: undefined;
};

// Session types for navigation
export type SessionCategory = 'work' | 'study' | 'sport' | 'other';
export type SessionStatus = 'completed' | 'interrupted' | 'in-progress';

export interface Session {
  id: string;
  title: string;
  category: SessionCategory;
  duration: number; // in minutes
  date: Date;
  status: SessionStatus;
  pomodorosCompleted: number;
  pomodorosTotal: number;
  tags?: string[];
  notes?: string;
  concentrationLevel?: number; // 1-5
}

export interface AppSettings {
  pomodoroDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  cyclesBeforeLongBreak: number;
  soundsEnabled: boolean;
  vibrationEnabled: boolean;
  silentMode: boolean;
  remindersEnabled: boolean;
  theme: 'light' | 'dark';
  accentColor: string;
  cloudBackupEnabled: boolean;
}

export interface FilterState {
  period: 'all' | 'today' | 'week' | 'month';
  categories: SessionCategory[];
  searchQuery: string;
}
