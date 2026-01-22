import { Text, View, StyleSheet, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import { stackNavigationProp } from '@react-navigation/stack'
import RootStackParamsList from '../stack/RootStackNavigator.tsx'
type HomeScreenNavigationProp = stackNavigationProp<RootStackParamsList,'Home'>
const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>()
  return (
    <View style = {styles.container}>
      <Text style = {styles.containerText}> Home Screen</Text>
      <Button color='skyblue' onPress={() => navigation.navigate('StackDemo')} title='Stack Navigation Demo' />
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
export default HomeScreen