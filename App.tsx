import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import PromoCodeCard from "./src/components/PromoCodeCard";
import type { PromoCode } from "./src/types/PromoCode";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={typography.title}>Teyvat Codes</Text>
      <PromoCodeCard promoCode={firstPromoCode} />
      <PromoCodeCard promoCode={secondPromoCode} />
      <PromoCodeCard promoCode={thirdPromoCode} />
      <PromoCodeCard promoCode={fourthPromoCode} />
      <PromoCodeCard promoCode={fifthPromoCode} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCFBFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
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

const firstPromoCode: PromoCode = {
  code: "TEYVAT-DEMO",
  reward: "60 Primogems",
  expiry: "31.12.2026",
};

const secondPromoCode: PromoCode = {
  code: "MORA-DEMO",
  reward: "10,000 Mora",
};

const thirdPromoCode: PromoCode = {
  code: "ONLY-CODE",
  expiry: "  ",
};

const fourthPromoCode: PromoCode = {
  code: "MYSTERY-CODE",
  expiry: "31.12.2026",
};

const fifthPromoCode: PromoCode = {
  code: "TEYVAT-DEMO",
  reward: "60 Primogems and 10,000 Mora and a special item",
  expiry: "31.12.2026",
};
