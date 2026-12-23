import DestinationCard from "@/components/destination-card";
import { useAccount } from "@/context/account-context";
import { translate } from "@/i18n/translations";
import {
  createTrip,
  getDestinations,
  getTrips,
} from "@/services/database";
import { getColors } from "@/theme";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default function TripsScreen() {
  const { user, language, theme } = useAccount();
  const params = useLocalSearchParams<{ destinationId?: string }>();
  const colors = getColors(theme);
  const [destinations, setDestinations] = useState<
    Awaited<ReturnType<typeof getDestinations>>
  >([]);
  const [trips, setTrips] = useState<Awaited<ReturnType<typeof getTrips>>>([]);
  const [name, setName] = useState("");
  const [destinationIndex, setDestinationIndex] = useState(0);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [picker, setPicker] = useState<"start" | "end" | null>(null);

  const load = useCallback(() => {
    let active = true;
    getDestinations().then((rows) => {
      if (active) {
        setDestinations(rows);
        const destinationId = Number(params.destinationId);
        if (destinationId) {
          const index = rows.findIndex(
            (destination) => destination.id === destinationId,
          );
          if (index >= 0) setDestinationIndex(index);
        }
      }
    });
    if (user) {
      getTrips(user.id).then((rows) => {
        if (active) setTrips(rows);
      });
    }
    return () => {
      active = false;
    };
  }, [params.destinationId, user]);

  useFocusEffect(load);

  async function addTrip() {
    if (!user || destinations.length === 0) return;
    const destination = destinations[destinationIndex];
    await createTrip(
      user.id,
      destination.id,
      name || `${destination.name} trip`,
      startDate ? formatDate(startDate) : "",
      endDate ? formatDate(endDate) : "",
    );
    setName("");
    setStartDate(null);
    setEndDate(null);
    setTrips(await getTrips(user.id));
  }

  if (!user) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>{translate(language, "signInTrips")}</Text>
      </View>
    );
  }

  const destination = destinations[destinationIndex];

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        {translate(language, "planTrip")}
      </Text>
      <TextInput
        onChangeText={setName}
        placeholder={translate(language, "tripName")}
        placeholderTextColor={colors.muted}
        style={[styles.input, { color: colors.text, borderColor: colors.border }]}
        value={name}
      />
      <Pressable
        onPress={() =>
          setDestinationIndex((destinationIndex + 1) % destinations.length)
        }
        style={[styles.destinationPicker, { borderColor: colors.border }]}
      >
        <Text style={{ color: colors.text }}>
          {translate(language, "destination")}: {destination?.name ?? "None"}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setPicker("start")}
        style={[styles.input, { borderColor: colors.border }]}
      >
        <Text style={{ color: colors.text }}>
          {translate(language, "startDate")}:{" "}
          {startDate ? formatDate(startDate) : translate(language, "selectDate")}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setPicker("end")}
        style={[styles.input, { borderColor: colors.border }]}
      >
        <Text style={{ color: colors.text }}>
          {translate(language, "endDate")}:{" "}
          {endDate ? formatDate(endDate) : translate(language, "selectDate")}
        </Text>
      </Pressable>
      {picker ? (
        <DateTimePicker
          value={(picker === "start" ? startDate : endDate) ?? new Date()}
          mode="date"
          display="default"
          onChange={(_, date) => {
            if (date) (picker === "start" ? setStartDate : setEndDate)(date);
            setPicker(null);
          }}
        />
      ) : null}
      <Pressable
        onPress={() => void addTrip()}
        style={[styles.button, { backgroundColor: colors.accent }]}
      >
        <Text style={styles.buttonText}>{translate(language, "addTrip")}</Text>
      </Pressable>

      <Text style={[styles.heading, { color: colors.text }]}>
        {translate(language, "yourTrips")}
      </Text>
      {trips.map((trip) => {
        const tripDestination = destinations.find(
          (item) => item.id === trip.destination_id,
        );
        return (
          <View key={trip.id} style={styles.tripWrap}>
            {tripDestination ? (
              <DestinationCard
                destination={tripDestination}
                imageURI={require("../../../assets/images/icon.png")}
              />
            ) : null}
            <View
              style={[
                styles.tripMeta,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.tripName, { color: colors.text }]}>
                {trip.name}
              </Text>
              {trip.start_date ? (
                <Text style={{ color: colors.muted }}>
                  {trip.start_date} — {trip.end_date || "open"}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
      {trips.length === 0 ? (
        <Text style={{ color: colors.muted }}>{translate(language, "noTrips")}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { flexGrow: 1, paddingBottom: 112, paddingHorizontal: 16, paddingTop: 16 },
  heading: { fontSize: 22, fontWeight: "800", marginVertical: 14 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  destinationPicker: { borderWidth: 1, borderRadius: 10, marginBottom: 10, padding: 12 },
  button: { alignItems: "center", borderRadius: 10, paddingVertical: 13 },
  buttonText: { color: "white", fontWeight: "800" },
  tripWrap: { alignItems: "center", marginBottom: 14 },
  tripMeta: {
    width: "92%",
    borderWidth: 1,
    borderRadius: 12,
    marginTop: -18,
    padding: 12,
  },
  tripName: { fontSize: 17, fontWeight: "800" },
});
