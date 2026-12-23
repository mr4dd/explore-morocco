import { Image, StyleSheet, Text, View } from "react-native";

type cardProps = {
    name: string;
    description: string;
    imageURI: string;
}

export default function card({name, description, imageURI}: cardProps) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: imageURI }} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{name}</Text>
                <Text>{description}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: "90%",
        marginBottom: 16,
        backgroundColor: "#fff",
        borderRadius: 12,
        overflow: "hidden",
        shadowColor: "black",
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 4
    },
    image: {
        width: "100%",
        height: 150,
    },
    textContainer: {
        padding: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 4,
    },
})
