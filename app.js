import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import store from './src/store';
import BlackjackScreen from './src/screens/BlackjackScreen';
import SlotsScreen from './src/screens/SlotsScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Blackjack') {
                iconName = focused ? 'card' : 'card-outline';
              } else if (route.name === 'Slots') {
                iconName = focused ? 'dice' : 'dice-outline';
              } else if (route.name === 'Dashboard') {
                iconName = focused ? 'bar-chart' : 'bar-chart-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#4CAF50',
            tabBarInactiveTintColor: 'gray',
            headerShown: true,
          })}
        >
          <Tab.Screen name="Blackjack" component={BlackjackScreen} />
          <Tab.Screen name="Slots" component={SlotsScreen} />
          <Tab.Screen name="Dashboard" component={DashboardScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
