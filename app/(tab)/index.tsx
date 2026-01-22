
import { View, Text, StyleSheet, Button } from 'react-native';
import { router } from 'expo-router';
const HomeScreen = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.containerText}> Home Screen</Text>
      <Button title='Go to Profile' onPress={() => router.push({
        pathname: '/profile',
        params: {
          name: 'From Home'
        }
      })} />
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    
  },
  containerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  }
})
export default HomeScreen