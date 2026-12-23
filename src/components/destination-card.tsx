import { useAccount } from "@/context/account-context";
import { DatabaseDestination, getDestinationPhotos } from "@/services/database";
import { translate } from "@/i18n/translations";
import { getColors } from "@/theme";
import { useEffect, useState, type ReactNode } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  destination: DatabaseDestination;
  imageURI: string | number;
  action?: ReactNode;
  initialExpanded?: boolean;
};

export default function DestinationCard({
  destination,
  imageURI,
  action,
  initialExpanded = false,
}: Props) {
  const { language, theme } = useAccount();
  const colors = getColors(theme);
  const [expanded, setExpanded] = useState(initialExpanded);
  const [photos, setPhotos] = useState<Array<{ id: number; url: string }>>([]);

  useEffect(() => {
    setExpanded(initialExpanded);
  }, [initialExpanded]);

  useEffect(() => {
    if (!expanded) return;
    getDestinationPhotos(destination.id).then(setPhotos);
  }, [expanded, destination.id]);

  const categories = destination.categories
    ?.split(",")
    .map((category) => category.trim())
    .filter(Boolean);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Image
        source={typeof imageURI === "number" ? imageURI : { uri: imageURI }}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.text }]}>
          {destination.name}
        </Text>
        {destination.rating ? (
          <Text style={[styles.rating, { color: colors.accent }]}>
            ★ {destination.rating.toFixed(1)}
          </Text>
        ) : null}
        <Text style={[styles.description, { color: colors.muted }]}>
          {destination.description}
        </Text>
        {action ? <View style={styles.action}>{action}</View> : null}

        {expanded ? (
          <View style={styles.details}>
            {categories?.length ? (
              <View style={styles.detailBlock}>
                <Text style={[styles.detailLabel, { color: colors.text }]}>
                  {translate(language, "categories")}
                </Text>
                <View style={styles.tags}>
                  {categories.map((category) => (
                    <Text
                      key={category}
                      style={[
                        styles.tag,
                        { color: colors.text, backgroundColor: colors.surfaceAlt },
                      ]}
                    >
                      {category}
                    </Text>
                  ))}
                </View>
              </View>
            ) : null}
            {destination.best_time_to_visit ? (
              <View style={styles.detailBlock}>
                <Text style={[styles.detailLabel, { color: colors.text }]}>
                  {translate(language, "bestTime")}
                </Text>
                <Text style={{ color: colors.muted }}>
                  {destination.best_time_to_visit}
                </Text>
              </View>
            ) : null}
            {destination.advice ? (
              <View style={styles.detailBlock}>
                <Text style={[styles.detailLabel, { color: colors.text }]}>
                  {translate(language, "advice")}
                </Text>
                <Text style={{ color: colors.muted }}>{destination.advice}</Text>
              </View>
            ) : null}
            {photos.length ? (
              <View style={styles.detailBlock}>
                <Text style={[styles.detailLabel, { color: colors.text }]}>
                  {translate(language, "gallery")}
                </Text>
                <View style={styles.gallery}>
                  {photos.map((photo) => (
                    <Image
                      key={photo.id}
                      source={
                        photo.url === "asset:icon"
                          ? require("../../assets/images/icon.png")
                          : { uri: photo.url }
                      }
                      style={styles.galleryImage}
                    />
                  ))}
                </View>
              </View>
            ) : null}
          </View>
        ) : null}

        <Pressable
          onPress={() => setExpanded((value) => !value)}
          style={styles.expandButton}
        >
          <Text style={{ color: colors.accent, fontWeight: "700" }}>
            {translate(language, expanded ? "hideDetails" : "showDetails")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "92%",
    marginBottom: 18,
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
  },
  image: { width: "100%", height: 190 },
  action: { marginTop: 12, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  textContainer: { padding: 16 },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 2 },
  rating: { fontSize: 15, fontWeight: "700", marginBottom: 8 },
  description: { lineHeight: 21 },
  details: { marginTop: 14 },
  detailBlock: { marginBottom: 12 },
  detailLabel: { fontSize: 15, fontWeight: "800", marginBottom: 5 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  tag: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  gallery: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  galleryImage: { width: 92, height: 92, borderRadius: 10 },
  expandButton: { alignItems: "center", paddingTop: 10 },
});
