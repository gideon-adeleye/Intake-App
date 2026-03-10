import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import WelcomeScreen     from '../screens/onboarding/WelcomeScreen';
import GoalScreen        from '../screens/onboarding/GoalScreen';
import SexScreen         from '../screens/onboarding/SexScreen';
import AgeScreen         from '../screens/onboarding/AgeScreen';
import HeightScreen      from '../screens/onboarding/HeightScreen';
import WeightScreen      from '../screens/onboarding/WeightScreen';
import ActivityScreen    from '../screens/onboarding/ActivityScreen';
import TargetSpeedScreen from '../screens/onboarding/TargetSpeedScreen';
import NameScreen        from '../screens/onboarding/NameScreen';
import CalculatingScreen from '../screens/onboarding/CalculatingScreen';
import ResultsScreen     from '../screens/onboarding/ResultsScreen';

import DashboardScreen from '../screens/main/DashboardScreen';
import LogScreen       from '../screens/main/LogScreen';
import ProgressScreen  from '../screens/main/ProgressScreen';
import ProfileScreen   from '../screens/main/ProfileScreen';

import { Colors } from '../theme';

const Stack = createStackNavigator();
const Tab   = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.light.background,
          borderTopColor:  Colors.light.border,
          borderTopWidth:  1,
          height:          80,
          paddingBottom:   20,
          paddingTop:      8,
        },
        tabBarActiveTintColor:   Colors.coral,
        tabBarInactiveTintColor: Colors.light.textMuted,
        tabBarLabelStyle: {
          fontFamily: 'PlusJakartaSans_500Medium',
          fontSize:   11,
        },
        tabBarIcon: ({ focused, color }) => {
          const icons = {
            Dashboard: focused ? 'home'        : 'home-outline',
            Log:       focused ? 'add-circle'  : 'add-circle-outline',
            Progress:  focused ? 'bar-chart'   : 'bar-chart-outline',
            Profile:   focused ? 'person'      : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Home'     }} />
      <Tab.Screen name="Log"       component={LogScreen}       options={{ title: 'Log Meal' }} />
      <Tab.Screen name="Progress"  component={ProgressScreen}  options={{ title: 'Progress' }} />
      <Tab.Screen name="Profile"   component={ProfileScreen}   options={{ title: 'Profile'  }} />
    </Tab.Navigator>
  );
}

export default function Navigation({ onboardingComplete }) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false, gestureEnabled: true }}
        initialRouteName={onboardingComplete ? 'MainApp' : 'Welcome'}
      >
        <Stack.Screen name="Welcome"     component={WelcomeScreen}     />
        <Stack.Screen name="Goal"        component={GoalScreen}        />
        <Stack.Screen name="Sex"         component={SexScreen}         />
        <Stack.Screen name="Age"         component={AgeScreen}         />
        <Stack.Screen name="Height"      component={HeightScreen}      />
        <Stack.Screen name="Weight"      component={WeightScreen}      />
        <Stack.Screen name="Activity"    component={ActivityScreen}    />
        <Stack.Screen name="TargetSpeed" component={TargetSpeedScreen} />
        <Stack.Screen name="Name"        component={NameScreen}        />
        <Stack.Screen name="Calculating" component={CalculatingScreen} />
        <Stack.Screen name="Results"     component={ResultsScreen}     />
        <Stack.Screen name="MainApp"     component={MainTabs}          />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
