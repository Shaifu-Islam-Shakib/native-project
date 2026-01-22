
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import CustomTabBar from '../../src/component/tab/CustomTabBar.tsx'
/*const TabRoot = () => {
  return (
    <Tabs screenOptions={({ route }) => {

      return {
        tabBarActiveTintColor: 'pink',
        tabBarInactiveTintColor: 'blue',
        //  tabBarActiveBackgroundColor: 'gray',
        //tabBarShowLabel: false,
        tabBarLabelStyle: {
          fontSize: 14,
        },
        tabBarStyle: {
          marginBottom: 60,
          marginHorizontal: 20,
          height: 90,
          paddingTop: 13,
          borderRadius: 8,
          backgroundColor: 'darkslateblue',
        },
        headerStyle: {
          // fontSize: 20,
          //           fontWeight: 'bold',
          //           color: 'darkblue'
        },
        headerTitleStyle: {
          //color: 'darkblue',
          fontWeight: 'bold',
        },
        headerTintColor: 'seagreen',
        headerTitleAlign: 'center',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = '';
          if (route.name === 'index') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'settings') {
            iconName = focused ? 'settings' : 'settings-outline'
          } else if (route.name === 'profile') {
            iconName = focused ? 'person' : 'person-outline'
          }
          return (
            <Ionicons name={iconName} size={size} color={color} />
          )
        }
      }
    }}>
      <Tabs.Screen name='index' options={{
        title: 'Home Screen',
        // tabBarLabel: "Home",
        //         tabBarIcon: ({ size, color, focused }) => (
        //           <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
        //         )
      }} />
      <Tabs.Screen name='settings' options={{
        title: 'Settings',
        headerStyle: {
          backgroundColor: 'lightgray',
        },
        headerTitleAlign: 'left',
        tabBarBadge: 5,
        tabBarBadgeStyle: {
          backgroundColor: 'gray',
        },
        tabBarLabel: "Settings"

      }} />
      <Tabs.Screen name='profile' options={{ title: 'Profile' }} />
    </Tabs >
  )
};*/

const TabRoot = () => {
  return (
    <Tabs tabBar={(props) => <CustomTabBar  {...props} />
    }>
      <Tabs.Screen name='index' options={{
        title: 'Home',
        tabBarLabel: 'Home'
      }} />
      <Tabs.Screen name='settings' options={{
        title: 'Settings',
        tabBarLabel: 'Settings'
      }} />
      <Tabs.Screen name='chats' options={{
        title: 'Chats',
        tabBarLabel: 'Chats'
      }} />

    </Tabs>
  )
};
export default TabRoot