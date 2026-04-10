import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Button } from 'react-native-elements';

export default function DurationExercise({ route, navigation }) {
  const { exercise, exercises } = route.params;

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running) {
      timer = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running]);

  const suggestedExercise = exercises.find(
    (ex) => ex.name === exercise.suggested
  );

  return (
    <View>
      <Text>{exercise.name}</Text>
      <Text>Time: {time}s</Text>

      <Button title="Start" onPress={() => setRunning(true)} />
      <Button title="Stop" onPress={() => setRunning(false)} />
      <Button title="Reset" onPress={() => setTime(0)} />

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