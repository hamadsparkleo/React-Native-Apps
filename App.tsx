import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import type { RootStackParamList } from "./navigation/types";
import HomeScreen from "./screens/home/HomeScreen";
import QoutesScreen from "./screens/qoutes/qoutes_screen";
import QuotePreviewScreen from "./screens/qoutes/quote_preview_screen";
import { Provider } from "react-redux";
import { store } from "./redux/store";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="QoutesScreen"
              component={QoutesScreen}
              options={{
                headerShown: false,
                title: "All Quotes",
                headerTitleAlign: "center",
                headerStyle: { backgroundColor: "teal" },
                headerTintColor: "white",
              }}
            />
            <Stack.Screen
              name="QuotePreview"
              component={QuotePreviewScreen}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}
