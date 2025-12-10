import React from "react";
import { Text, View } from "react-native";

export default function StarRating({ rating = 0, max = 5 }) {
  const full = Math.round(rating);
  const stars = Array.from({ length: max }, (_, i) => (i < full ? "★" : "☆")).join("");
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ color: "#F59E0B", fontSize: 14 }}>{stars}</Text>
    </View>
  );
}
