import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={typography.title}>Teyvat Codes</Text>

      <View style={styles.card}>
        <Text style={typography.code}>TEYVAT-DEMO</Text>

        <View style={styles.row}>
          <Text style={typography.normal}>60 Primogems</Text>
          <Text style={typography.label}>Before 31.12.2026</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#F0F0FF",
    padding: 16,
    borderRadius: 16,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

const typography = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222238",
  },
  code: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#674613",
  },
  normal: {
    fontSize: 16,
    color: "#222238",
  },
  label: {
    fontSize: 14,
    color: "#444438",
  }
});
