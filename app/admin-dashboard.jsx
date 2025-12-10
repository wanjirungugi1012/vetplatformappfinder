import React, { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import api from "../services/api";

export default function AdminDashboard() {
  const [pendingVets, setPendingVets] = useState([]);

  useEffect(() => {
    fetchPendingVets();
  }, []);

  const fetchPendingVets = async () => {
    try {
      const res = await api.get("/admin/vets?status=pending");
      setPendingVets(res.data);
    } catch (err) {
      console.error("Error loading vets:", err);
      Alert.alert("Error", "Could not load pending vets.");
    }
  };

  const handleVerify = async (vetId, action) => {
    try {
      if (action === "approve") {
        await api.post(`/admin/vets/${vetId}/verify`);
      } else {
        await api.post(`/admin/vets/${vetId}/reject`, { notes: "Rejected by admin" });
      }
      fetchPendingVets();
    } catch (err) {
      console.error("Error verifying vet", err);
      Alert.alert("Error", "Could not complete action.");
    }
  };

  const renderVet = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={
          item.photo
            ? { uri: item.photo }
            : require("../assets/images/default-avatar.png")
        }
        style={styles.avatar}
      />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.kvb}>KVB: {item.kvb_number}</Text>
        <Text style={styles.location}>{item.location}</Text>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.btn, styles.approveBtn]}
          onPress={() => handleVerify(item.user_id, "approve")}
        >
          <Text style={styles.btnText}>Approve</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.rejectBtn]}
          onPress={() => handleVerify(item.user_id, "reject")}
        >
          <Text style={styles.btnText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vet Verification Requests</Text>
      <FlatList
        data={pendingVets}
        keyExtractor={(v) => v.user_id.toString()}
        renderItem={renderVet}
        ListEmptyComponent={<Text>No pending vet requests.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
  },

  avatar: { width: 50, height: 50, borderRadius: 25 },

  name: { fontSize: 16, fontWeight: "600" },
  kvb: { fontSize: 14, marginTop: 4 },
  location: { fontSize: 13, color: "#555" },

  buttonRow: { flexDirection: "row", marginLeft: 10 },

  btn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  approveBtn: { backgroundColor: "#16A34A" },
  rejectBtn: { backgroundColor: "#DC2626" },

  btnText: { color: "#fff", fontWeight: "600" },
});
