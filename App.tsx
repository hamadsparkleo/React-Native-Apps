import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import MainDrawer from './src/navigation/mainDrawer';
import type { RootStackParamList } from './src/navigation/types';
import QuotePreviewScreen from './src/screens/quotes/quotePreviewScreen';
import { store } from './src/redux/store';
import { ResponsiveLayoutProvider } from './src/hooks/useResponsiveLayout';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <ResponsiveLayoutProvider>
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainDrawer" component={MainDrawer} />
            <Stack.Screen name="QuotePreview" component={QuotePreviewScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
    </ResponsiveLayoutProvider>
  );
}
