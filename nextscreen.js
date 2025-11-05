import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './Styless';

export default function nextscreen() {
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [fetchedValue, setFetchedValue] = useState('');

  const storeData = async () => {
    if (!key.trim() || !value.trim()) {
      Alert.alert('Error', 'Please enter both key and value');
      return;
    }
    try {
      await AsyncStorage.setItem(key.trim(), value);
      Alert.alert('Success', `Stored: ${key.trim()} = ${value}`);
      setKey('');
      setValue('');
      setFetchedValue('');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const fetchData = async () => {
    if (!key.trim()) {
      Alert.alert('Error', 'Please enter a key');
      return;
    }
    try {
      const result = await AsyncStorage.getItem(key.trim());
      if (result !== null) {
        setFetchedValue(result);
        Alert.alert('Fetched!', `Value: ${result}`);
      } else {
        setFetchedValue('');
        Alert.alert('Not Found', 'No data found for this key');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const removeData = async () => {
    if (!key.trim()) {
      Alert.alert('Error', 'Please enter a key');
      return;
    }
    try {
      const existing = await AsyncStorage.getItem(key.trim());
      if (existing !== null) {
        await AsyncStorage.removeItem(key.trim());
        Alert.alert('Removed', `Key "${key.trim()}" removed successfully`);
        setFetchedValue('');
        setKey('');
        setValue('');
      } else {
        Alert.alert('Not Found', 'No data found for this key');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const quickKey = (testKey) => {
    setKey(testKey);
    setValue('');
    setFetchedValue('');
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>AsyncStorage Assignment</Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Enter key"
          value={key}
          onChangeText={setKey}
          style={styles.input}
        />

        <TextInput
          placeholder="Enter value"
          value={value}
          onChangeText={setValue}
          style={styles.input}
        />

        <TouchableOpacity style={styles.buttonStore} onPress={storeData}>
          <Text style={styles.buttonText}>Store Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonFetch} onPress={fetchData}>
          <Text style={styles.buttonText}>Fetch Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonRemove} onPress={removeData}>
          <Text style={styles.buttonText}>Remove Data</Text>
        </TouchableOpacity>

        {fetchedValue !== '' && (
          <Text style={styles.result}>Fetched Value: {fetchedValue}</Text>
        )}
      </View>

      <Text style={[styles.header, { fontSize: 18, marginTop: 10 }]}>Quick Test Keys:</Text>
      <View style={styles.quickKeysContainer}>
        <TouchableOpacity style={styles.quickKeyButton} onPress={() => quickKey('userToken')}>
          <Text style={styles.buttonText}>userToken</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickKeyButton} onPress={() => quickKey('theme')}>
          <Text style={styles.buttonText}>theme</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickKeyButton} onPress={() => quickKey('language')}>
          <Text style={styles.buttonText}>language</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
