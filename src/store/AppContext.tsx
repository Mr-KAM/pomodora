import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session, AppSettings, FilterState, SessionCategory } from '../navigation/types';
import { mockSessions } from '../utils/mockData';

// Storage keys
const SETTINGS_STORAGE_KEY = '@pomodoro_settings';
const SESSIONS_STORAGE_KEY = '@pomodoro_sessions';

// Default settings
const defaultSettings: AppSettings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  cyclesBeforeLongBreak: 4,
  soundsEnabled: true,
  vibrationEnabled: true,
  silentMode: false,
  remindersEnabled: true,
  theme: 'light',
  accentColor: '#5B9BD5',
  cloudBackupEnabled: true,
};

// Default filter state
const defaultFilterState: FilterState = {
  period: 'all',
  categories: [],
  searchQuery: '',
};

// App state
interface AppState {
  sessions: Session[];
  settings: AppSettings;
  filters: FilterState;
  currentSession: Session | null;
  isTimerRunning: boolean;
  remainingTime: number;
  isLoading: boolean;
}

const initialState: AppState = {
  sessions: [],
  settings: defaultSettings,
  filters: defaultFilterState,
  currentSession: null,
  isTimerRunning: false,
  remainingTime: 0,
  isLoading: true,
};

// Action types
type AppAction =
  | { type: 'SET_SESSIONS'; payload: Session[] }
  | { type: 'ADD_SESSION'; payload: Session }
  | { type: 'UPDATE_SESSION'; payload: Session }
  | { type: 'DELETE_SESSION'; payload: string }
  | { type: 'SET_SETTINGS'; payload: AppSettings }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'SET_FILTERS'; payload: FilterState }
  | { type: 'UPDATE_FILTERS'; payload: Partial<FilterState> }
  | { type: 'START_SESSION'; payload: Session }
  | { type: 'PAUSE_TIMER' }
  | { type: 'RESUME_TIMER' }
  | { type: 'STOP_SESSION' }
  | { type: 'COMPLETE_SESSION' }
  | { type: 'SET_REMAINING_TIME'; payload: number }
  | { type: 'SET_LOADING'; payload: boolean };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SESSIONS':
      return { ...state, sessions: action.payload };
    case 'ADD_SESSION':
      return { ...state, sessions: [action.payload, ...state.sessions] };
    case 'UPDATE_SESSION':
      return {
        ...state,
        sessions: state.sessions.map((s) =>
          s.id === action.payload.id ? action.payload : s
        ),
      };
    case 'DELETE_SESSION':
      return {
        ...state,
        sessions: state.sessions.filter((s) => s.id !== action.payload),
      };
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    case 'UPDATE_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'START_SESSION':
      return {
        ...state,
        currentSession: action.payload,
        isTimerRunning: true,
        remainingTime: action.payload.duration * 60,
      };
    case 'PAUSE_TIMER':
      return { ...state, isTimerRunning: false };
    case 'RESUME_TIMER':
      return { ...state, isTimerRunning: true };
    case 'STOP_SESSION':
      return {
        ...state,
        currentSession: null,
        isTimerRunning: false,
        remainingTime: 0,
      };
    case 'COMPLETE_SESSION':
      return {
        ...state,
        currentSession: state.currentSession
          ? { ...state.currentSession, status: 'completed' }
          : null,
        isTimerRunning: false,
      };
    case 'SET_REMAINING_TIME':
      return { ...state, remainingTime: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

// Context
interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Convenience methods
  addSession: (session: Omit<Session, 'id'>) => void;
  updateSession: (session: Session) => void;
  deleteSession: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  updateFilters: (filters: Partial<FilterState>) => void;
  startSession: (session: Omit<Session, 'id' | 'status'>) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  stopSession: () => void;
  completeSession: () => void;
  getFilteredSessions: () => Session[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from storage on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save settings when changed
  useEffect(() => {
    if (!state.isLoading) {
      saveSettings(state.settings);
    }
  }, [state.settings, state.isLoading]);

  const loadData = async () => {
    try {
      // Load settings
      const settingsJson = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      if (settingsJson) {
        dispatch({ type: 'SET_SETTINGS', payload: JSON.parse(settingsJson) });
      }

      // For now, use mock data for sessions
      // In production, load from AsyncStorage or API
      dispatch({ type: 'SET_SESSIONS', payload: mockSessions });
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const saveSettings = async (settings: AppSettings) => {
    try {
      await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  // Convenience methods
  const addSession = (sessionData: Omit<Session, 'id'>) => {
    const session: Session = {
      ...sessionData,
      id: Date.now().toString(),
    };
    dispatch({ type: 'ADD_SESSION', payload: session });
  };

  const updateSession = (session: Session) => {
    dispatch({ type: 'UPDATE_SESSION', payload: session });
  };

  const deleteSession = (id: string) => {
    dispatch({ type: 'DELETE_SESSION', payload: id });
  };

  const updateSettings = (settings: Partial<AppSettings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
  };

  const updateFilters = (filters: Partial<FilterState>) => {
    dispatch({ type: 'UPDATE_FILTERS', payload: filters });
  };

  const startSession = (sessionData: Omit<Session, 'id' | 'status'>) => {
    const session: Session = {
      ...sessionData,
      id: Date.now().toString(),
      status: 'in-progress',
    };
    dispatch({ type: 'START_SESSION', payload: session });
  };

  const pauseTimer = () => {
    dispatch({ type: 'PAUSE_TIMER' });
  };

  const resumeTimer = () => {
    dispatch({ type: 'RESUME_TIMER' });
  };

  const stopSession = () => {
    dispatch({ type: 'STOP_SESSION' });
  };

  const completeSession = () => {
    if (state.currentSession) {
      const completedSession: Session = {
        ...state.currentSession,
        status: 'completed',
      };
      dispatch({ type: 'ADD_SESSION', payload: completedSession });
    }
    dispatch({ type: 'COMPLETE_SESSION' });
  };

  const getFilteredSessions = (): Session[] => {
    let filtered = [...state.sessions];
    const { period, categories, searchQuery } = state.filters;

    // Filter by period
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    if (period === 'today') {
      filtered = filtered.filter((s) => new Date(s.date) >= today);
    } else if (period === 'week') {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      filtered = filtered.filter((s) => new Date(s.date) >= weekAgo);
    } else if (period === 'month') {
      const monthAgo = new Date(today);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filtered = filtered.filter((s) => new Date(s.date) >= monthAgo);
    }

    // Filter by categories
    if (categories.length > 0) {
      filtered = filtered.filter((s) => categories.includes(s.category));
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.tags?.some((t) => t.toLowerCase().includes(query))
      );
    }

    return filtered;
  };

  const value: AppContextValue = {
    state,
    dispatch,
    addSession,
    updateSession,
    deleteSession,
    updateSettings,
    updateFilters,
    startSession,
    pauseTimer,
    resumeTimer,
    stopSession,
    completeSession,
    getFilteredSessions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook for using context
export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Export default settings for reference
export { defaultSettings, defaultFilterState };
