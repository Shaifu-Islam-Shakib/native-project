import { createStackNavigator } from '@react-navigation/stack'
import StackScreen1 from '../screen/StackScreen1.tsx'
import StackScreen2 from '../screen/StackScreen2.tsx'
type ScreenStackParamList = {
  StackScreenOne: undefined;
  StackScreenTwo: {
    itemId: number
  }
}
const Stack = createStackNavigator<ScreenStackParamList>()
const ScreenStack = () => {
return (
    <Stack.Navigator>
    <Stack.Screen name="StackScreenOne" component={StackScreen1} />
    <Stack.Screen name="StackScreenTwo" option={(route) => ({ title: `Item ${route.params.itemId}` })} component={StackScreen2} />
  </Stack.Navigator>
  )
}
export default ScreenStack