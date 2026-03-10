import 'react-native-gesture-handler';
import { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Navigation from './src/navigation';
import useStore from './src/store';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const loadAll = useStore(s => s.loadAll);
  const isLoading = useStore(s => s.isLoading);
  const onboardingComplete = useStore(s => s.onboardingComplete);

  const [fontsLoaded] = useFonts({
    'PlusJakartaSans_400Regular':   require('./assets/fonts/PlusJakartaSans-Regular.ttf'),
    'PlusJakartaSans_500Medium':    require('./assets/fonts/PlusJakartaSans-Medium.ttf'),
    'PlusJakartaSans_600SemiBold':  require('./assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    'PlusJakartaSans_700Bold':      require('./assets/fonts/PlusJakartaSans-Bold.ttf'),
    'PlusJakartaSans_800ExtraBold': require('./assets/fonts/PlusJakartaSans-ExtraBold.ttf'),
  });

  useEffect(() => { loadAll(); }, []);

  const onLayout = useCallback(async () => {
    if (fontsLoaded && !isLoading) await SplashScreen.hideAsync();
  }, [fontsLoaded, isLoading]);

  if (!fontsLoaded || isLoading) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View style={{ flex: 1 }} onLayout={onLayout}>
          <Navigation onboardingComplete={onboardingComplete} />
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
