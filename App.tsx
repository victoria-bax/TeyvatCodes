import { StatusBar } from "expo-status-bar";
import { FlatList, StyleSheet, Text, View } from "react-native";
import PromoCodeCard from "./src/components/PromoCodeCard";
import type { PromoCode } from "./src/types/PromoCode";
import { useState } from "react";

export default function App() {
  const [redeemedPromoCodes, setRedeemedPromoCodes] = useState<Set<string>>(
    () => new Set<string>(),
  );
  function handleToggleRedeemed(code: string) {
    setRedeemedPromoCodes((prev) => {
      const next = new Set(prev);
      if (!next.delete(code)) {
        next.add(code);
      }
      return next;
    });
  }
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={typography.title}>Promo Codes</Text>
      <FlatList
        style={{ width: "100%" }}
        data={promoCodes}
        extraData={redeemedPromoCodes}
        renderItem={({ item }) => (
          <PromoCodeCard
            promoCode={item}
            isRedeemed={redeemedPromoCodes.has(item.code)}
            onToggleRedeemed={() => handleToggleRedeemed(item.code)}
          />
        )}
        keyExtractor={(item) => item.code}
        contentContainerStyle={{ gap: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCFBFF",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    gap: 24,
  },
});

const typography = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#282343",
  },
});

const promoCodes: PromoCode[] = [
  {
    code: "TEYVAT-DEMO",
    reward: "60 Primogems",
    expiry: "31.12.2026",
  },
  {
    code: "MORA-DEMO",
    reward: "10,000 Mora",
  },
  {
    code: "1234567",
    expiry: "  ",
  },
  {
    code: "MYSTERY-CODE",
    expiry: "31.12.2026",
  },
  {
    code: "TEYVAT-DEMO-123",
    reward: "60 Primogems and 10,000 Mora and a special item",
    expiry: "31.12.2026",
  },
  {
    code: "TSARITSA",
    expiry: "  ",
  },
  {
    code: "JONGLI",
    expiry: "31.12.2024",
  },
  {
    code: "VENTI",
    reward: "60 Primogems and 10,000 Mora and a special item",
    expiry: "31.12.2026",
  },
];
