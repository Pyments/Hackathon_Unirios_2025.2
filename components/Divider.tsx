import { View, StyleSheet } from "react-native";

const Divider = () => {
    return(
        <View style={styles.divider} />
    );
}

const styles = StyleSheet.create({
    divider: {
        flex: 1,
        borderBottomColor: "#dadadaff",
        borderBottomWidth: 2
  },
});

export default Divider;