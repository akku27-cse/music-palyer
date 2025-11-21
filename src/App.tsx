import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import SplashScreen from './components/splashScreen/SplashScreen'
import LandingScreen from './components/landingScreen/LandingScreen'
import MusicPlayerScreen from './components/musicPlayer/MusicPlayerScreen'
import ArtistProfile from './components/artistProfile/ArtistProfile'
import FAQScreen from './components/faq/FAQScreen'
import ContactScreen from './components/contact/ContactScreen'
import HelpScreen from './components/help/HelpScreen'
import AboutScreen from './components/about/AboutScreen'
export type RootStackParamList = {
  SplashScreen: undefined;
  LandingScreen: undefined;
  MusicPlayerScreen: undefined;
  ArtistProfile: { artistName: string };
  FAQScreen: undefined;
  ContactScreen: undefined;
  HelpScreen: undefined;
  AboutScreen: undefined;
}
const Stack = createNativeStackNavigator<RootStackParamList>();
const App = () =>  {
  const isDarkMode = useColorScheme() === 'light';
  
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
            <Stack.Navigator initialRouteName='SplashScreen' screenOptions={{headerShown: false}}>
              <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
              <Stack.Screen name="MusicPlayerScreen" component={MusicPlayerScreen} options={{ headerShown: false }} />
              <Stack.Screen name="ArtistProfile" component={ArtistProfile} options={{ headerShown: false }} />
              <Stack.Screen name="FAQScreen" component={FAQScreen} options={{ headerShown: false }} />
              <Stack.Screen name="ContactScreen" component={ContactScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HelpScreen" component={HelpScreen} options={{ headerShown: false }} />
              <Stack.Screen name="AboutScreen" component={AboutScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    </SafeAreaProvider>
  )
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;