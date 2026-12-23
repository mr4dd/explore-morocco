import { useAccount } from "@/context/account-context";
import { getDestinations } from "@/services/database";
import { getColors } from "@/theme";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen() {
  const { theme } = useAccount();
  const colors = getColors(theme);
  const [destinations, setDestinations] = useState<
    Awaited<ReturnType<typeof getDestinations>>
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getDestinations()
      .then((rows) => {
        if (active) setDestinations(rows);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 31.7917,
          longitude: -7.0926,
          latitudeDelta: 12,
          longitudeDelta: 12,
        }}
      >
        {destinations.map((destination) => {
          const parts = destination.coordinates?.split(",");
          if (!parts || parts.length !== 2) return null;
          const latitude = Number(parts[0]);
          const longitude = Number(parts[1]);
          if (!Number.isFinite(latitude) || !Number.isFinite(longitude))
            return null;
          return (
            <Marker
              key={destination.id}
              coordinate={{ latitude, longitude }}
              title={destination.name}
              description={destination.description ?? undefined}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/destinations",
                  params: { destinationId: String(destination.id) },
                })
              }
            />
          );
        })}
      </MapView>
      {destinations.length === 0 ? (
        <Text style={[styles.empty, { color: colors.text }]}>
          No mapped destinations.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  empty: {
    position: "absolute",
    alignSelf: "center",
    bottom: 24,
    backgroundColor: "white",
    padding: 10,
  },
});
