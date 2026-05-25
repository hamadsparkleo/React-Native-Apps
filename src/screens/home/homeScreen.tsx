import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DrawerMenuButton from "../../components/drawerMenuButton";
import ReusableButton from "../../components/reusableButton";
import type { HomeScreenNavigationProp } from "../../navigation/types";
import { useHomeScreen } from "./useHomeScreen";
import { homeStyles } from "./homeScreen.styles";
import { useResponsiveLayout } from "../../hooks/useResponsiveLayout";

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const {isMobile} = useResponsiveLayout();
  const {
    loading,
    error,
    quote,
    author,
    numberOfQuotesDisplayed,
    getApiResponse,
  } = useHomeScreen();

  isMobile && useEffect(() => {
    void getApiResponse();
    console.log("Number of quotes displayed", numberOfQuotesDisplayed);
  }, []);

  return (
    <SafeAreaView
      style={homeStyles.container}
      edges={["top", "right", "left", "bottom"]}
    >
      <View style={homeStyles.topBar}>
        <DrawerMenuButton />
      </View>
      <View style={homeStyles.quoteFixedContainer}>
        <ScrollView
          style={homeStyles.quoteScroll}
          contentContainerStyle={homeStyles.quoteScrollContent}
          showsVerticalScrollIndicator={false}
        >
          {loading ? (
            <ActivityIndicator size="large" color="#ffffff" />
          ) : error ? (
            <Text style={homeStyles.errorText}>{error}</Text>
          ) : (
            <View style={homeStyles.quoteContentContainer}>
              <Text style={homeStyles.numberOfQuotesDisplayedText}>
                Quote {numberOfQuotesDisplayed}
              </Text>
              <View style={homeStyles.spacer} />
              <Text style={homeStyles.quoteText}>
                &ldquo;
                {isMobile
                  ? quote
                  : "Life is like a box of chocolates, you never know what you're gonna get. Life is like a box of chocolates, you never know what you're gonna get. Life is like a box of chocolates, you never know what you're gonna get."}
                &rdquo;
              </Text>
              <View style={homeStyles.spacer} />
              <Text style={homeStyles.authorText}>
                ~ {isMobile ? author : "XYZ"}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      <View style={homeStyles.buttonsContainer}>
        <ReusableButton
          onPress={() => void getApiResponse()}
          buttonText={loading ? "Loading..." : "Get New Quote"}
          isLoading={loading}
        />
        <View style={homeStyles.spacer} />
        <ReusableButton
          onPress={() => navigation.navigate("QuotesScreen")}
          buttonText="See All Quotes"
        />
      </View>
    </SafeAreaView>
  );
}
