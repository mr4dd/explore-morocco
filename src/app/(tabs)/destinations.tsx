import DestinationCard from "@/components/destination-card";
import {
  getDestinations,
  getFavoriteDestinations,
  toggleFavorite,
} from "@/services/database";
import { useAccount } from "@/context/account-context";
import { translate } from "@/i18n/translations";
import { getColors } from "@/theme";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useRef } from "react";
import type { ScrollViewInstance } from "react-native";

const localDestinationImage = require("../../../assets/images/icon.png");

export default function DestinationsScreen() {
  const { user, language, theme } = useAccount();
  const { destinationId } = useLocalSearchParams<{ destinationId?: string }>();
  const colors = getColors(theme);
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const selectedY = useRef<number | null>(null);
  const [destinations, setDestinations] = useState<
    Awaited<ReturnType<typeof getDestinations>>
  >([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    let active = true;
    async function load() {
      if (active) setDestinations(await getDestinations());
      if (active && user) {
        const favorites = await getFavoriteDestinations(user.id);
        if (active) setFavoriteIds(new Set(favorites.map((item) => item.id)));
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [user]);

  function scrollToSelectedDestination(y: number) {
    if (!destinationId) return;
    selectedY.current = y;
    requestAnimationFrame(() => {
      scrollViewRef.current?.scrollTo({
        y: Math.max(0, y - 24),
        animated: true,
      });
    });
  }

  async function favorite(destinationId: number) {
    if (!user) return;
    const saved = await toggleFavorite(user.id, destinationId);
    setFavoriteIds((current) => {
      const next = new Set(current);
      if (saved) next.add(destinationId);
      else next.delete(destinationId);
      return next;
    });
  }

  function planTrip(destinationId: number) {
    router.push({
      pathname: "/(tabs)/trips",
      params: { destinationId: String(destinationId) },
    });
  }

  return (
    <ScrollView
      ref={scrollViewRef}
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
    >
      {destinations.map((destination) => (
        <View
          key={destination.id}
          style={styles.cardWrap}
          onLayout={
            String(destination.id) === destinationId
              ? (event) => {
                  scrollToSelectedDestination(event.nativeEvent.layout.y);
                }
              : undefined
          }
        >
          <DestinationCard
            destination={destination}
            initialExpanded={String(destination.id) === destinationId}
            imageURI={localDestinationImage}
            action={
              user ? (
                <View style={styles.actions}>
                  <Pressable
                    onPress={() => void favorite(destination.id)}
                    style={[styles.favorite, { backgroundColor: colors.accent }]}
                  >
                    <Text style={styles.favoriteText}>
                      {favoriteIds.has(destination.id)
                        ? translate(language, "saved")
                        : translate(language, "save")}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => planTrip(destination.id)}
                    style={[styles.tripButton, { borderColor: colors.accent }]}
                  >
                    <Text style={{ color: colors.accent, fontWeight: "800" }}>
                      Plan trip
                    </Text>
                  </Pressable>
                </View>
              ) : undefined
            }
          />
          {!user ? (
            <Text style={[styles.signIn, { color: colors.muted }]}>
              {translate(language, "signInSave")}
            </Text>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 16 },
  cardWrap: { width: "100%", alignItems: "center" },
  actions: { flexDirection: "row", gap: 8 },
  favorite: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
  favoriteText: { color: "white", fontWeight: "700" },
  tripButton: { borderRadius: 18, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8 },
  signIn: { marginTop: -30, marginBottom: 30, color: "#666" },
});
