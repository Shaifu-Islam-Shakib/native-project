
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function Layout() {
  //       <Stack.Screen name="(tab)" />
  return (
    <Stack screenOptions={{ headerShown: false }} >

      <Stack.Screen name="index" />
    </Stack>
  );
}