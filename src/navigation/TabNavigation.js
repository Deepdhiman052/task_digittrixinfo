// TabNavigator.js
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import HomeScreen from '../screens/HomeScreen';
import { SafeAreaView } from 'react-native';
import FavoritesScreen from '../screens/Faviourites';

const Tab = createMaterialTopTabNavigator();

const MyTabs = () => {
  return (
    <SafeAreaView style={{flex:1}}>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: 'black',
          tabBarStyle: { backgroundColor: '#e8f0ff' },
          tabBarIndicatorStyle: { backgroundColor: 'black' },
        }}
      >
        <Tab.Screen name="All Users" component={HomeScreen} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

export default MyTabs;
