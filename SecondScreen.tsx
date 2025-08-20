import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function SecondScreen({ navigation, route }: any) {
  const { name, age, gender } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, {name}!</Text>
      <Text>Age: {age}</Text>
      <Text>Gender: {gender}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 10 },
});
