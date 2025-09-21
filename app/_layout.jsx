import { Stack } from "expo-router";
import '../index.css'

export default function RootLayout() {
  return(
    <>
    <Stack>
      <Stack.Screen name='index' options={{ title: 'Index' }} />
      <Stack.Screen name='Login' options={{ title: 'Login' }} />
      <Stack.Screen name='SignUp' options={{ title: 'SignUp' }} />
      <Stack.Screen name='ProjectsPage' options={{ title: 'ProjecsPage' }} />
      <Stack.Screen name='TasksPage' options={{ title: 'TasksPage' }} />
    </Stack>
    </>
  )
}
