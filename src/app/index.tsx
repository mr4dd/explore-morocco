import destinations from '@/app/screens/destinations';
import favorites from '@/app/screens/favorites';
import home from '@/app/screens/home';

import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from '@react-navigation/bottom-tabs';
import {
  createStaticNavigation
} from '@react-navigation/native';

const MyTabs = createBottomTabNavigator({
  screens: {
    Destinations: createBottomTabScreen({
      screen: destinations
    }),
    Favorites: createBottomTabScreen({
      screen: favorites,
    }),
    Home: createBottomTabScreen({
      screen: home,
    }),
  },
});

const Navigation = createStaticNavigation(MyTabs);

export default function App() {
  return <Navigation />;
}