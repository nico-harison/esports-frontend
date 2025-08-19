import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import Home from './src/screens/Home/Home';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TournamentLists from './src/screens/TournamentLists.js/TournamentLists';
import TournamentDetails from './src/screens/TournamentDetails/TournamentDetails';
import DetailsList from './src/screens/DetailsList/DetailsList';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="DetailsList" component={DetailsList} />
        <Stack.Screen name="TournamentLists" component={TournamentLists} />
        <Stack.Screen name="TournamentDetails" component={TournamentDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
