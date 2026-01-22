import {
  View, Text, StyleSheet, SafeAreaView, Pressable, TouchableOpacity, Image

} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
/*const CustomDrawer = ({ navigation }) => {


  return (
    <SafeAreaView style={styles.container}>
      <Image style={styles.image} source={require('../../assets/images/react-logo.png')} />
      <Text style={styles.profileText}>{'View Profile'}</Text>
      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => navigation.navigate('Home')}>
        <Image style={styles.icon} source={require('../../assets/images/favicon.png')} />
        <Text style={styles.iconTxt}>Home</Text>
      </Pressable>

      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => navigation.navigate('Chats')}>
        <Image style={styles.icon} source={require('../../assets/images/splash-icon.png')} />
        <Text style={styles.iconTxt}>Chats</Text>
      </Pressable>

      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => navigation.navigate('Settings')}>
        <Image style={styles.icon} source={require('../../assets/images/partial-react-logo.png')} />
        <Text style={styles.iconTxt}>Settings</Text>
      </Pressable>
    </SafeAreaView>
  )
};*/
/*

const CustomDrawer = (props) => {


  return (
    <SafeAreaView style={styles.container}>
    
      <Image style={styles.image} source={require('../../assets/images/react-logo.png')} />
      <Text style={styles.profileText}>{'View Profile'}</Text>

      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => props.navigation.navigate('Home')}>
        <Image style={styles.icon} source={require('../../assets/images/favicon.png')} />
        <Text style={styles.iconTxt}>Home</Text>
      </Pressable>

      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => props.navigation.navigate('Chats')}>
        <Image style={styles.icon} source={require('../../assets/images/splash-icon.png')} />
        <Text style={styles.iconTxt}>Chats</Text>
      </Pressable>

      <Pressable style={({ pressed }) => [styles.btn, { backgroundColor: pressed ? 'white' : 'gray' }]} onPress={() => props.navigation.navigate('Settings')}>
        <Image style={styles.icon} source={require('../../assets/images/partial-react-logo.png')} />
        <Text style={styles.iconTxt}>Settings</Text>
      </Pressable>
    </SafeAreaView>
  )
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'lightgray',
    flex: 1,
    alignItems: 'center',
  },
  image: {
    marginTop: 60,
  },
  profileText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  icon: {
    width: 25,
    height: 25,
    alignSelf: 'center',
    marginLeft: 5,

  },
  iconTxt: {
    marginLeft: 15,
    fontSize: 19,
    fontWeight: 'bold',
  },
  btn: {
    alignItems: 'center',
    backgroundColor: 'gray',
    flexDirection: 'row',
    width: '80%',
    borderRadius: 10,
    marginTop: 20,
    height: 36,

  }
})*/

import {
  DrawerContentScrollView, useDrawerStatus, DrawerItem
} from '@react-navigation/drawer';

/*const CustomDrawer = (props) => {
  const { state } = props;
  console.log(props.descriptors);
  (state.routes).map((route, index) => {
    const { title, drawerLabel, drawerIcon } = props.descriptors[route.key].options;
    console.log(drawerIcon)

  })

  const isDrawerOpen = useDrawerStatus() === 'open';


  const activeRouteName = state.routes[state.index].name;



  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>My App</Text>
      </View>

      {state.routes.map((route, index) => {
        const isFocused = activeRouteName === route.name;
        const label = route.name; // Use route name or get label from options

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.item, isFocused && styles.activeItem]}
            onPress={() => props.navigation.navigate(route.name)}
          >
            <Text style={[styles.itemText, isFocused && styles.activeText]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </DrawerContentScrollView>
  );
}*/

/*const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  item: {
    padding: 15,
    marginVertical: 5,
    borderRadius: 15,
    backgroundColor: 'gray',
  },
  activeItem: {
    backgroundColor: 'pink',
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  activeText: {
    color: 'white',
    fontWeight: 'bold',
  },
});*/
/*
const CustomDrawer = (props) => {
  const { state, ...rest } = props;
  const { routes, index: activeIndex } = state;

  return (
    <DrawerContentScrollView {...props}>
      {routes.map((route, index) => {
        // You can get the label from the options or the route name
        const { title, drawerLabel, drawerIcon } = props.descriptors[route.key].options;

        const label = drawerLabel || title || route.name;
        const isActive = activeIndex === index;

        return (
          <DrawerItem
            key={route.key}
            label={label}
            icon={drawerIcon}
            onPress={() => props.navigation.navigate(route.name)}
            style={[styles.item, isActive && styles.activeItem]}
            labelStyle={[styles.label, isActive && styles.activeLabel]}
          // You can also adjust the icon color if needed
          />
        );
      })}
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  item: {
    borderRadius: 8,
    marginHorizontal: 8,
    marginVertical: 2,
    backgroundColor: 'skyblue',
  },
  activeItem: {
    backgroundColor: 'gray',
  },
  label: {
    color: '#333',
  },
  activeLabel: {
    color: 'white',
    fontWeight: 'bold',
  },
});*/

const screens = [
  {
    name: "Home",
    label: "Home",
    // icon: require("../../assets/images/icon.png"), // Local image
    icon: ({ focused, color, size }) => (<Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />),
    index: 0
  },
  {
    name: "Settings",
    label: "Settings",
    icon: ({ focused, color, size }) => (<Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />),
    index: 2
  },
  {
    name: "Chats",
    label: "Chats",
    icon: ({ focused, color, size }) => (<Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />),
    index: 1
  },
];

const CustomDrawer = (props) => {
  const { state, navigation, ...rest } = props
  const { index: activeIndex } = state
  // console.log('routesName', state.routeNames[state.index])
  //   console.log('routes', state.routes[state.index].name)

  const activeRoute = state.routeNames[state.index]
  return (
    <DrawerContentScrollView {...props}>
      {
        screens.map((screen) => {
          
          const isActive = activeIndex === screen.index
          
          

          return (<DrawerItem
            //key={screen.key}
            onPress={() => navigation.navigate(screen.name)}
            label={screen.label}
            focused={activeRoute === screen.name}
            icon={
              screen.icon
            }
              // screen.icon({ focused, color, size })
              //<// Image
              //                 source={screen.icon}
              //                 style={[styles.icon, { tintColor: color }]}
              //               />
            
            activeTintColor="#6200ee" // Active text color
            inactiveTintColor="#333" // Inactive text color
            style={[styles.item, isActive && styles.activeItem]}
          />)
        })
      }
    </DrawerContentScrollView>
  )
};
const styles = StyleSheet.create({
  icon: {
    width: 24, // Fixed size like an icon
    height: 24,
    resizeMode: "contain", // Maintain aspect ratio
  },
  item: {
    backgroundColor: 'skyblue',
    marginBottom: 5,
  },
  activeItem: {
    backgroundColor: 'gray',
  }
});

export default CustomDrawer