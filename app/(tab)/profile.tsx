import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
const Profile = () => {
  const { name } = useLocalSearchParams()
  return (
    <View style={styles.container}>
      <Text style={styles.containerText}> Profile Screen</Text>
      <Text style={styles.containerText}> {name}</Text>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  }
})
export default Profile