import { StyleSheet, View } from 'react-native';
import React from 'react';
import User from './screens/HomeScreen';
import { UserProvider } from './service/UserContext';
import MyTabs from './navigation/TabNavigation';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  return (
    <UserProvider>
      <NavigationContainer>
        <MyTabs />
      </NavigationContainer>
    </UserProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
