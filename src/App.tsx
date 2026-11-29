import { StyleSheet, Text, View } from "react-native";
export default function App() {
  return (
    <View style={styles.container}>
      {" "}
      <Text style={styles.title}> CampusMarket </Text>{" "}
      <Text style={styles.description}>
        {" "}
        Buy and sell products within your campus.{" "}
      </Text>{" "}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: "bold" },
  description: { fontSize: 16, marginTop: 10 },
});
