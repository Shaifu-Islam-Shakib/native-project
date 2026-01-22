import { Text, Button, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import { stackNavigationProp } from '@react-navigation/stack'
import { ScreenStackParamList } from '../stack/ScreenStack.tsx'
type StackScreenNavigationProp = stackNavigationProp<ScreenStackParamList, 'StackScreen1'>
const StackScreen1 = () => {
  const navigation = useNavigation<StackScreenNavigationProp>()
  return (
    <View>
      <Text>Stack Screen One</Text>
      <Button color='pink' onPress={() => navigation.navigate('StackScreenTwo', { itemId: 12477 })} title = 'Go to screen two' />
    </View>
  )

}
export default StackScreen1