import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import AboutUsScreen from "../screens/about/aboutUsScreen";
import HomeScreen from "../screens/home/homeScreen";
import QuoteEntryScreen from "../screens/quoteEntryForm/quoteEntryScreen";
import QuotesScreen from "../screens/quotes/quotesScreen";
import type { TabParamList } from "./types";
import { useResponsiveLayout } from "../hooks/useResponsiveLayout";

const Tab = createBottomTabNavigator<TabParamList>();

export default function MainTabs() {
  const { isDesktop } = useResponsiveLayout();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#F5F0E6",
        tabBarInactiveTintColor: "rgba(245, 240, 230, 0.65)",
        tabBarStyle: {
          display: isDesktop ? "none" : "flex",
          position: "absolute",
          marginHorizontal: 24,
          marginBottom: 24,
          left: 0,
          right: 0,
          bottom: 0,
          height: 64,
          borderRadius: 32,
          backgroundColor: "#008080",
          borderTopWidth: 0,
          paddingHorizontal: 12,
          elevation: 10,
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.2,
          shadowRadius: 12,
        },
        tabBarItemStyle: {
          marginVertical: 6,
          borderRadius: 24,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === "Home"
              ? "home"
              : route.name === "QuotesScreen"
                ? "book"
                : route.name === "QuoteEntryScreen"
                  ? "add-circle"
                  : "information-circle";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name="QuotesScreen"
        component={QuotesScreen}
        options={{ title: "All Quotes" }}
      />
      <Tab.Screen
        name="QuoteEntryScreen"
        component={QuoteEntryScreen}
        options={{ title: "Add Quote" }}
      />
      <Tab.Screen
        name="AboutUsScreen"
        component={AboutUsScreen}
        options={{ title: "About Us" }}
      />
    </Tab.Navigator>
  );
}
