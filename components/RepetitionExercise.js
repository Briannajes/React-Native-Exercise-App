import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button } from 'react-native-elements';

export default function RepetitionExercise({ route, navigation }) {
  const { exercise, exercises } = route.params;
  const [count, setCount] = useState(0);

  const suggestedExercise = exercises.find(
    (ex) => ex.name === exercise.suggested
  );

  return (
    <View>
      <Text>{exercise.name}</Text>
      <Text>Reps: {count}</Text>

      <Button title="Add Rep" onPress={() => setCount(count + 1)} />
      <Button title="Reset" onPress={() => setCount(0)} />

      <Button
        title={`Go to ${exercise.suggested}`}
        onPress={() =>
          navigation.push(
            suggestedExercise.type === 'reps'
              ? 'RepetitionExercise'
              : 'DurationExercise',
            {
              exercise: suggestedExercise,
              exercises: exercises
            }
          )
        }
      />

      <Button title="Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}