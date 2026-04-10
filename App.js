import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import DurationExercise from './components/DurationExercise';
import Home from './components/Home';
import RepetitionExercise from './components/RepetitionExercise';

const Stack = createNativeStackNavigator();

export default function App() {
  const exercises = [
    { id: '1', name: 'Push Ups', type: 'reps', suggested: 'Jumping Jacks' },
    { id: '2', name: 'Sit Ups', type: 'reps', suggested: 'Plank' },
    { id: '3', name: 'Jumping Jacks', type: 'duration', suggested: 'Push Ups' },
    { id: '4', name: 'Plank', type: 'duration', suggested: 'Sit Ups' }
  ];

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => <Home {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="RepetitionExercise" component={RepetitionExercise} />
        <Stack.Screen name="DurationExercise" component={DurationExercise} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}