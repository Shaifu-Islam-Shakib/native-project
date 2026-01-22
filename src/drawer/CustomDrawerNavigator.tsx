import { View, Text, StyleSheet, Image } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import ChatScreen from './screen/ChatScreen.tsx'
import HomeScreen from './screen/HomeScreen.tsx'
import SettingsScreen from './screen/SettingsScreen.tsx'
import CustomDrawer from './CustomDrawer.tsx'

type CustomDrawerParamList = {
  Home: undefined;
  Chats: undefined;
  Settings: undefined;
}

const Drawer = createDrawerNavigator<CustomDrawerParamList>()

const CustomDrawerNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{
      // drawerActiveBackgroundColor: 'pink',
      //       drawerActiveTintColor: 'blue',
      drawerStyle: {
        width: 250,
        borderRadius: 10,
      }
    }}
      drawerContent={(props) => <CustomDrawer {...props} />

      }>
      <Drawer.Screen name='Home' component={HomeScreen} />
      <Drawer.Screen name='Chats' component={ChatScreen} />
      <Drawer.Screen name='Settings' component={SettingsScreen} />
    </Drawer.Navigator>
  )
};
export default CustomDrawerNavigator