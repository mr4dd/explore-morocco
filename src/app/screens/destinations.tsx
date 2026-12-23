import DestinationCard from "@/components/destination-card";
import { ScrollView, StyleSheet } from "react-native";

const destinations = [
    {
        name: "Marrakech",
        description: "Explore the markets, gardens, and lively streets of the Red City.",
        imageURI: "https://images.unsplash.com/photo-1597212618440-806262de4f6b",
    },
    {
        name: "Chefchaouen",
        description: "Wander through the blue-painted streets of the Rif Mountains.",
        imageURI: "https://images.unsplash.com/photo-1552767059-ce55e2f5fb9e",
    },
    {
        name: "Sahara Desert",
        description: "Discover sweeping dunes and unforgettable desert sunsets.",
        imageURI: "https://images.unsplash.com/photo-1509316785289-025f5b846b35",
    },
];

export default function DestinationsScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            {destinations.map((destination) => (
                <DestinationCard
                    key={destination.name}
                    name={destination.name}
                    description={destination.description}
                    imageURI={destination.imageURI}
                />
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        paddingVertical: 16,
    },
});