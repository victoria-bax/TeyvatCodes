import { Pressable, StyleSheet, Text, View } from "react-native";
import type { PromoCode } from "../types/PromoCode";
import { useState } from "react";

type PromoCodeCardProps = {
  promoCode: PromoCode;
};

export default function PromoCodeCard({ promoCode }: PromoCodeCardProps) {
  const [isRedeemed, setIsRedeemed] = useState(false);

  const hasReward = Boolean(promoCode.reward?.trim());
  const hasExpiry = Boolean(promoCode.expiry?.trim());

  function handleToggleRedeemed() {
    setIsRedeemed((prev) => !prev);
  }

  return (
    <View style={styles.card}>
      <Text style={typography.code}>{promoCode.code}</Text>

      {(hasReward || hasExpiry) && (
        <View style={styles.row}>
          {hasReward && (
            <Text style={typography.normal}>{promoCode.reward}</Text>
          )}
          {hasExpiry && (
            <Text style={[typography.label, { marginStart: "auto" }]}>
              Before {promoCode.expiry}
            </Text>
          )}
        </View>
      )}
      {isRedeemed && <Text style={typography.label}>Redeemed!</Text>}
      <Pressable
        onPress={handleToggleRedeemed}
        style={({ pressed }) => [
          styles.button,
          isRedeemed && styles.buttonRedeemed,
          pressed && styles.buttonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={
          isRedeemed
            ? `Undo redeemed mark for ${promoCode.code}`
            : `Mark ${promoCode.code} as redeemed`
        }
      >
        <Text style={[typography.button]}>
          {isRedeemed ? "Undo" : "Mark as Redeemed"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#EFECFA",
    padding: 16,
    borderRadius: 16,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    width: "100%",
    minHeight: 48,
    backgroundColor: "#D2C6FA",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonRedeemed: {
    backgroundColor: "#C3E8DC",
  },
  buttonPressed: {
    opacity: 0.85,
  },
});

const typography = StyleSheet.create({
  code: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#815016",
  },
  normal: {
    fontSize: 16,
    color: "#282343",
    flexShrink: 1,
  },
  label: {
    fontSize: 14,
    color: "#58546D",
  },
  button: {
    fontSize: 20,
    fontWeight: 500,
    color: "#282343",
    textAlign: "center",
  },
});
