import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StatusBar} from 'react-native';

import IntroScreen from './src/screens/IntroScreen';
import FitnessTestScreen from './src/screens/FitnessTestScreen';
import ResultScreen from './src/screens/ResultScreen';
import HomeScreen from './src/screens/HomeScreen';
import LoadingScreen from './src/screens/LoadingScreen';

export type RootStackParamList = {
  Loading: undefined;
  Intro: undefined;
  FitnessTest: undefined;
  Result: {testResult: 'pass' | 'fail'; score: number};
  Home: undefined;   // ✅ keep it Home, not HomeScreen
};

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  const [initialRoute, setInitialRoute] = useState<string>('Loading');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkEligibilityStatus();
  }, []);

  const checkEligibilityStatus = async () => {
    try {
      const eligibilityStatus = await AsyncStorage.getItem('eligibilityStatus');
      const lastFailedTest = await AsyncStorage.getItem('lastFailedTest');

      if (eligibilityStatus === 'passed') {
        setInitialRoute('Home'); // ✅ correct name
      } else if (lastFailedTest) {
        const failedDate = new Date(lastFailedTest);
        const now = new Date();
        const daysDifference = Math.floor(
          (now.getTime() - failedDate.getTime()) / (1000 * 3600 * 24),
        );

        if (daysDifference < 7) {
          setInitialRoute('Result');
        } else {
          setInitialRoute('Intro');
        }
      } else {
        setInitialRoute('Intro');
      }
    } catch (error) {
      console.error('Error checking eligibility status:', error);
      setInitialRoute('Intro');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{
            headerStyle: {backgroundColor: '#1a1a2e'},
            headerTintColor: '#fff',
            headerTitleStyle: {fontWeight: 'bold'},
          }}>
          <Stack.Screen
            name="Loading"
            component={LoadingScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Intro"
            component={IntroScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="FitnessTest"
            component={FitnessTestScreen}
            options={{
              title: 'Fitness Test',
              headerLeft: () => null,
            }}
          />
          <Stack.Screen
            name="Result"
            component={ResultScreen}
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="Home"   // ✅ correct route name
            component={HomeScreen}
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;
