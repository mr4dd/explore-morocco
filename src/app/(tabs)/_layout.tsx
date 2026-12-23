import { useAccount } from "@/context/account-context";
import { translate } from "@/i18n/translations";
import { getColors } from "@/theme";
import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

export default function TabsLayout() {
  const { language, theme } = useAccount();
  const colors = getColors(theme);
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 76,
          paddingTop: 8,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          title: translate(language, "map"),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "map", android: "map" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="destinations"
        options={{
          title: translate(language, "explore"),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "safari", android: "explore" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: translate(language, "favorites"),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "heart", android: "favorite" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: translate(language, "trips"),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "airplane", android: "flight" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: translate(language, "account"),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "person.crop.circle", android: "account_circle" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
    </Tabs>
  );
}
