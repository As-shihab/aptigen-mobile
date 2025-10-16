import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import onboard from '../screens/OnBoard';


export type RootStackParamList = {
  onBoard: undefined;
  Login: undefined;
  Home: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainStack() {
  return (
    <Stack.Navigator initialRouteName="onBoard" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="onBoard" component={onboard} />

    </Stack.Navigator>
  );
}
