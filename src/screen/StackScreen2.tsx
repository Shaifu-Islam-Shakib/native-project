import { View, StyleSheet, Button, Text } from 'react-native';
import { stackNavigationProp } from '@react-navigation/stack'
import { useNavigation, RouteProp, useRoute } from '@react-navigation/native'
import { ScreenStackParamList } from '../stack/ScreenStack.tsx'
type Screen2StackNavigationProp = l<ScreenStackParamList, 'StackScreen2'>
type Screen2StackRouteProp = RouteProp<ScreenStackParamList, 'StackScreen2'>
const StackScreen2 = () => {
  const navigation = useNavigation<Screen2StackNavigationProp>()
  const route = useRoute<Screen2StackRouteProp>()
  return (
    <View>
    <Text>Screen Two</Text>
    <Text>Item Id:{route.params.itemId}</Text>
      <Button title='Go Back' onPress={() => navigation.goBack()} />
    </View>
    )
}
export default StackScreen2