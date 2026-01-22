import { View, Text, StyleSheet } from 'react-native';
const Settings = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.containerText}> Setting Screen</Text>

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
export default Settings