import React from 'react';
import { FlatList, View } from 'react-native';
import { Button } from 'react-native-elements';

export default function Home({ navigation, exercises }) {

  const handlePress = (item) => {
    navigation.push(
      item.type === 'reps' ? 'RepetitionExercise' : 'DurationExercise',
      {
        exercise: item,
        exercises: exercises
      }
    );
  };

  return (
    <View>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={item.name}
            onPress={() => handlePress(item)}
            containerStyle={{ margin: 10 }}
          />
        )}
      />
    </View>
  );
}