import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screen/HomeScreen.tsx'
import ScreenStack from './ScreenStack.tsx'
export type RootStackParamsList = {
  Home: undefined;
  StackDemo: undefined;
}
const Stack = createStackNavigator<RootStackParamsList>();
const RootStackNavigator = () => {

  return (
    <Stack.Navigator>
      <Stack.Screen name='Home' component={HomeScreen} />
      <Stack.Screen name='StackDemo' component={ScreenStack} />
    </Stack.Navigator>
  )
};
export default RootStackNavigator