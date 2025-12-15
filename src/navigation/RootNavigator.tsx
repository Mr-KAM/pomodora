import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BottomTabNavigator } from './BottomTabNavigator';
import { SessionRunningScreen } from '../screens/SessionRunningScreen';
import { EndOfSessionScreen } from '../screens/EndOfSessionScreen';
import { NewSessionSheet } from '../modals/NewSessionSheet';
import { AdvancedFilterModal } from '../modals/AdvancedFilterModal';
import { colors } from '../theme/colors';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * RootNavigator - Main stack navigator
 * 
 * Contains:
 * - MainTabs (bottom tab navigator)
 * - SessionRunning (timer screen)
 * - EndOfSession (completion modal)
 * - NewSession (modal sheet)
 * - AdvancedFilter (modal)
 */
export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      
      <Stack.Screen
        name="SessionRunning"
        component={SessionRunningScreen}
        options={{
          animation: 'slide_from_bottom',
        }}
      />
      
      <Stack.Screen
        name="EndOfSession"
        component={EndOfSessionScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      
      <Stack.Screen
        name="NewSession"
        component={NewSessionSheet}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      
      <Stack.Screen
        name="AdvancedFilter"
        component={AdvancedFilterModal}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack.Navigator>
  );
};
