import type { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type TabParamList = {
  Home: undefined;
  QuotesScreen: undefined;
  QuoteEntryScreen: undefined;
  AboutUsScreen: undefined;
};

export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList> | undefined;
};

export type RootStackParamList = {
  MainDrawer: undefined;
  QuotePreview: { quote: string; author: string };
};

export type HomeScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Home'>,
  DrawerNavigationProp<DrawerParamList>
>;

export type QuotesScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'QuotesScreen'>,
  CompositeNavigationProp<
    DrawerNavigationProp<DrawerParamList>,
    NativeStackNavigationProp<RootStackParamList>
  >
>;
