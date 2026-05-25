import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import type { TabParamList } from './types';

import type { DrawerParamList } from './types';
import MainTabs from './mainTabs';

const Drawer = createDrawerNavigator<DrawerParamList>();

function MainDrawerContent({ navigation, state }: DrawerContentComponentProps) {
  const mainTabsRoute = state.routes.find((route) => route.name === 'MainTabs');
  const nestedTabState = mainTabsRoute?.state; //home, quotes or about us

  const activeTab =
    nestedTabState && nestedTabState.index != null
      ? ((nestedTabState.routes?.[nestedTabState.index]?.name as keyof TabParamList | undefined) ??
        'Home')
      : ((mainTabsRoute?.params as { screen?: keyof TabParamList } | undefined)?.screen ?? 'Home');

  return (
    <DrawerContentScrollView>
      <DrawerItem
        label="Home"
        focused={activeTab === 'Home'}
        activeBackgroundColor="rgba(255, 255, 255, 0.15)"
        inactiveBackgroundColor="#008080"
        inactiveTintColor="rgba(245, 240, 230, 0.65)"
        activeTintColor="#FFFFFF"
        
        onPress={() => {
          navigation.navigate('MainTabs', { screen: 'Home' });
          navigation.closeDrawer();
        }}
      />
      <DrawerItem
        label="All Quotes"
        focused={activeTab === 'QuotesScreen'}
        activeBackgroundColor="rgba(255, 255, 255, 0.15)"
        inactiveBackgroundColor="#008080"
        inactiveTintColor="rgba(245, 240, 230, 0.65)"
        activeTintColor="#FFFFFF"
        onPress={() => {
          navigation.navigate('MainTabs', { screen: 'QuotesScreen' });
          navigation.closeDrawer();
        }}
      />
      <DrawerItem
        label="Add Quote"
        focused={activeTab === 'QuoteEntryScreen'}
        activeBackgroundColor="rgba(255, 255, 255, 0.15)"
        inactiveBackgroundColor="#008080"
        inactiveTintColor="rgba(245, 240, 230, 0.65)"
        activeTintColor="#FFFFFF"
        onPress={() => {
          navigation.navigate('MainTabs', { screen: 'QuoteEntryScreen' });
          navigation.closeDrawer();
        }}
      />
      <DrawerItem
        label="About Us"
        focused={activeTab === 'AboutUsScreen'}
        activeBackgroundColor="rgba(255, 255, 255, 0.15)"
        inactiveBackgroundColor="#008080"
        inactiveTintColor="rgba(245, 240, 230, 0.65)"
        activeTintColor="#FFFFFF"
        onPress={() => {
          navigation.navigate('MainTabs', { screen: 'AboutUsScreen' });
          navigation.closeDrawer();
        }}
      />
    </DrawerContentScrollView>
  );
}

export default function MainDrawer() {
  return (
    <Drawer.Navigator
      initialRouteName="MainTabs"
      drawerContent={(props) => <MainDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#F5F0E6',
        drawerInactiveTintColor: 'rgba(245, 240, 230, 0.65)',
        drawerStyle: { backgroundColor: '#008080' },
        drawerLabelStyle: { fontSize: 16, fontWeight: '600' },
      }}
    >
      <Drawer.Screen name="MainTabs" component={MainTabs} />
    </Drawer.Navigator>
  );
}
