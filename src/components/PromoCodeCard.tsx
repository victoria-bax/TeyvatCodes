import { StyleSheet, Text, View } from "react-native";
import type { PromoCode } from "../types/PromoCode";

type PromoCodeCardProps = {
  promoCode: PromoCode;
};

export default function PromoCodeCard({ promoCode }: PromoCodeCardProps) {
  const hasReward = Boolean(promoCode.reward?.trim());
  const hasExpiry = Boolean(promoCode.expiry?.trim());
  return (
    <View style={styles.card}>
      <Text style={typography.code}>{promoCode.code}</Text>

      {(hasReward || hasExpiry) && (
        <View style={styles.row}>
          {hasReward && (
            <Text style={typography.normal}>{promoCode.reward}</Text>
          )}
          {hasExpiry && (
            <Text style={typography.label}>Before {promoCode.expiry}</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
  code: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#674613",
  },
  normal: {
    fontSize: 16,
    color: "#222238",
    flexShrink: 1,
  },
  label: {
    fontSize: 14,
    color: "#444438",
    marginStart: "auto",
  },
});
