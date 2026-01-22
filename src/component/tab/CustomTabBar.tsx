
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


const CustomTabBar = ({ state, navigation, descriptors }) => {

  return (
    <View style={styles.container}>
      {
        (state?.routes).map((route, index) => {
          const { options } = descriptors[route.key]
          const label = options?.tabBarLabel || route.name
          const isFocused = state.index === index
          console.log("focus: ", isFocused)
          const onpress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true
            })
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route?.name)
            }
          }
          return (
            <TouchableOpacity

              key={index}
              style={[styles.btn, { backgroundColor: isFocused ? 'rgba(0,0,0,0.1)' : 'gray', }]}
              // onPress={() => navigation.navigate(route.name)}
              onPress={onpress}
            >
              <Text style={styles.btnText}>{label}</Text>
            </TouchableOpacity>
          )
        })
      }
    </View >
  )
};

const styles = StyleSheet.create({
  container: {
    //paddingHorizontal: 20,
    //paddingVertical: 30,
    marginBottom: 50,
    backgroundColor: 'rgba(0,0,0,0.1)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  btn: {

    color: 'white',
    padding: 1,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  }
})
export default CustomTabBar