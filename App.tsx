import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SecondScreen from './SecondScreen';

const Stack = createNativeStackNavigator();

function StartScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const handleSubmit = () => {
    if (!name || !age || !gender) {
      Alert.alert('Please fill in all fields');
      return;
    }
    // Navigate to SecondScreen and pass the data
    navigation.navigate('Second', { name, age, gender });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome! Please enter your info:</Text>

      <Text>Name:</Text>
      <TextInput style={styles.input} placeholder="Enter your name" value={name} onChangeText={setName} />

      <Text>Age:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <Text>Gender:</Text>
      <TextInput style={styles.input} placeholder="Enter your gender" value={gender} onChangeText={setGender} />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Start">
        <Stack.Screen name="Start" component={StartScreen} />
        <Stack.Screen name="Second" component={SecondScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f0f0f0' },
  title: { fontSize: 22, marginBottom: 20, textAlign: 'center' },
  input: { height: 40, borderColor: '#888', borderWidth: 1, marginBottom: 15, paddingHorizontal: 10, backgroundColor: '#fff' },
});
