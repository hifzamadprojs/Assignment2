import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './Styless'; 

export default function Asyncscreen({ navigation }) {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');

  const saveName = async () => {
    try {
      await AsyncStorage.setItem('name', name);
      Alert.alert('Saved!', 'Your name is stored');
    } catch (error) {
      console.log('Error saving data', error);
    }
  };

  const getName = async () => {
    try {
      const value = await AsyncStorage.getItem('name');
      if (value !== null) {
        setSavedName(value);
      } else {
        Alert.alert('Nothing found', 'No name saved yet');
      }
    } catch (error) {
      console.log('Error reading data', error);
    }
  };

  const deleteName = async () => {
    try {
      await AsyncStorage.removeItem('name');
      setSavedName('');
      Alert.alert('Deleted!', 'Name removed');
    } catch (error) {
      console.log('Error deleting data', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>AsyncStorage</Text>

      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <View style={styles.buttonContainer}>
        <Button title="Save Name" color="#69acf5ff" onPress={saveName} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Get Name" color="#80f09aff" onPress={getName} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Delete Name" color="#DC3545" onPress={deleteName} />
      </View>

      {savedName ? (
        <Text style={styles.savedText}>Saved Name: {savedName}</Text>
      ) : null}

      {/* Navigation to Assignment Screen */}
      <View style={{ marginTop: 20 }}>
        <Button
          title="Go to Assignment"
          onPress={() => navigation.navigate('nextscreen')}
        />
      </View>
    </View>
  );
}
