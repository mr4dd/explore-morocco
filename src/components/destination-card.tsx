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
  const [photos, setPhotos] = useState<{ id: number; url: string }[]>([]);

  useEffect(() => {
    let active = true;
    getDestinationPhotos(destination.id).then((destinationPhotos) => {
      if (active) setPhotos(destinationPhotos);
    });
    return () => {
      active = false;
    };
  }, [destination.id]);

  const firstPhoto = photos.find(
    (photo) => photo.url && photo.url !== "asset:icon",
  )?.url;
  const fallbackImage =
    typeof imageURI === "string" && imageURI !== "asset:icon"
      ? imageURI
      : null;
  const heroImage = firstPhoto ?? fallbackImage;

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
      <View style={styles.imageWrap}>
        {heroImage ? (
          <Image source={{ uri: heroImage }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]} />
        )}
        {destination.rating ? (
          <View style={styles.ratingPill}>
            <Text style={styles.ratingText}>★ {destination.rating.toFixed(1)}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.text }]}>
          {destination.name}
        </Text>
        <Text
          numberOfLines={expanded ? undefined : 3}
          style={[styles.description, { color: colors.muted }]}
        >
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
                  {photos
                    .filter((photo) => photo.url !== "asset:icon")
                    .map((photo) => (
                      <Image
                        key={photo.id}
                        source={{ uri: photo.url }}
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
          style={[
            styles.expandButton,
            { backgroundColor: colors.surfaceAlt },
          ]}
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
    marginBottom: 20,
    borderRadius: 26,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  imageWrap: { padding: 8, paddingBottom: 0 },
  image: { width: "100%", height: 210, borderRadius: 20 },
  imagePlaceholder: { backgroundColor: "#d8d5cb" },
  ratingPill: {
    position: "absolute",
    right: 18,
    top: 18,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  ratingText: { color: "#20231d", fontSize: 13, fontWeight: "900" },
  action: { marginTop: 12, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  textContainer: { padding: 18 },
  title: { fontSize: 24, fontWeight: "900", letterSpacing: -0.5, marginBottom: 7 },
  description: { fontSize: 15, lineHeight: 22 },
  details: { marginTop: 14 },
  detailBlock: { marginBottom: 12 },
  detailLabel: { fontSize: 15, fontWeight: "800", marginBottom: 6 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  tag: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 },
  gallery: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  galleryImage: { width: 92, height: 92, borderRadius: 10 },
  expandButton: {
    alignItems: "center",
    borderRadius: 14,
    marginTop: 12,
    paddingVertical: 11,
  },
});
