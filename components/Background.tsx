import { LinearGradient } from "expo-linear-gradient"
import { StyleSheet } from "react-native";

const Background = () => {
    return (
        <LinearGradient
            colors={["#f0b40fff", "transparent"]}
            style={styles.background}
            start={{ x: 0, y: 3 }}
            end={{ x: 0, y: 0 }}
        />
    );
}

const styles = StyleSheet.create({
    background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});

export default Background;