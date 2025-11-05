import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Asyncscreen from './Screens/Asyncscreen';
import Nextscreen from './Screens/nextscreen';  

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Asyncscreen">
        <Stack.Screen name="Asyncscreen" component={Asyncscreen} options={{ title: 'Previous screen' }} />
        <Stack.Screen name="nextscreen" component={Nextscreen} options={{ title: 'AsyncStorage Assignment' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
