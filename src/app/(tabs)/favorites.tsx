import DestinationCard from "@/components/destination-card";
import { useAccount } from "@/context/account-context";
import { translate } from "@/i18n/translations";
import { getFavoriteDestinations } from "@/services/database";
import { getColors } from "@/theme";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const localDestinationImage = require("../../../assets/images/icon.png");

export default function FavoritesScreen() {
  const { user, language, theme } = useAccount();
  const colors = getColors(theme);
  const [favorites, setFavorites] = useState<
    Awaited<ReturnType<typeof getFavoriteDestinations>>
  >([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      if (user) {
        getFavoriteDestinations(user.id).then((rows) => {
          if (active) setFavorites(rows);
        });
      } else {
        setFavorites([]);
      }
      return () => {
        active = false;
      };
    }, [user]),
  );

  if (!user) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>
          {translate(language, "signInFavorites")}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
    >
      {favorites.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          imageURI={localDestinationImage}
        />
      ))}
      {favorites.length === 0 ? (
        <Text style={{ color: colors.muted }}>
          {translate(language, "noFavorites")}
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: {
    alignItems: "center",
    flexGrow: 1,
    paddingBottom: 112,
    paddingTop: 16,
  },
});
