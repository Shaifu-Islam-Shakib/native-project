

import { View, Text, StyleSheet, Image } from 'react-native';

import { NavigationContainer } from '@react-navigation/native'
import { createDrawerNavigator } from '@react-navigation/drawer'
import HomeScreen from './screen/HomeScreen.tsx'
import SettingsScreen from './screen/SettingsScreen.tsx'
import ChatScreen from './screen/ChatScreen.tsx'
type DrawerParamList = {
  Home: undefined;
  Settings: undefined;
  Chats: undefined;
}
const Drawer = createDrawerNavigator<DrawerParamList>()
const DrawerNavigator = () => {
  return (

    <Drawer.Navigator screenOptions={{
      drawerActiveBackgroundColor: 'gray',
      drawerStyle: {
        backgroundColor: 'skyblue',
        width: 250,
        
      },
      // drawerItemStyle: {
      //         backgroundColor: 'peachpuff',
      //         marginVertical: 2,
      //       }
    }}>
      <Drawer.Screen name='Home' component={HomeScreen} options={{
        drawerIcon: ({ size, focused }) => {
          return (
            <Image style={{
              width: size,
              height: size,
              tintColor: focused ? 'blue' : 'black'

            }} source={require('../../assets/images/favicon.png')} />
          )
        },
        drawerLabel: ({ size, focused }) => {
          return (
            <Text style={{
              color: focused ? 'hotpink' : 'black',
              fontSize: 18,
              fontWeight: 'bold',
            }}>{'Homes'}</Text>
          )
        }
      }} />
      <Drawer.Screen name='Settings' component={SettingsScreen} options={{
        drawerIcon: ({ size, focused }) => {
          return (
            <Image style={{
              width: size,
              height: size,
              tintColor: focused ? 'blue' : 'black'

            }} source={require('../../assets/images/icon.png')} />
          )
        },
        drawerLabel: ({ size, focused }) => {
          return (
            <Text style={{
              color: focused ? 'hotpink' : 'black',
              fontSize: 18,
              fontWeight: 'bold',
            }}>{'Settings'}</Text>
          )
        }
      }} />
      <Drawer.Screen name='Chats' component={ChatScreen} options={{
        drawerIcon: ({ size, focused }) => {
          return (
            <Image style={{
              width: size,
              height: size,
              tintColor: focused ? 'blue' : 'black'

            }} source={require('../../assets/images/react-logo.png')} />
          )
        },
        drawerLabel: ({ size, focused }) => {
          return (
            <Text style={{
              color: focused ? 'hotpink' : 'black',
              fontSize: 18,
              fontWeight: 'bold',
            }}>{'Chats'}</Text>
          )
        }
      }} />

    </Drawer.Navigator>

  )
};
export default DrawerNavigator