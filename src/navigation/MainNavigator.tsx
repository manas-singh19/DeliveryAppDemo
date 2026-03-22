/**
 * MainNavigator — Handles Deliveries → Optimised Route flow
 */
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { MainStackParamList } from '../types';
import { DeliveriesScreen } from '../screens/delivery';
import { OptimisedRouteScreen } from '../screens/route';

const Stack = createStackNavigator<MainStackParamList>();

const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Deliveries" component={DeliveriesScreen} />
      <Stack.Screen name="OptimisedRoute" component={OptimisedRouteScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
