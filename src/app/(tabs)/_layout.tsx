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
        headerStyle: {
          backgroundColor: colors.background,
          shadowColor: "transparent",
        },
        headerTintColor: colors.text,
        headerTitleStyle: { fontSize: 20, fontWeight: "800" },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 24,
          bottom: 10,
          height: 72,
          left: 12,
          marginHorizontal: 12,
          paddingBottom: 8,
          paddingTop: 8,
          position: "absolute",
          right: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 18,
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
