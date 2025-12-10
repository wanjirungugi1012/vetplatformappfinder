import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import api from "../services/api";

export default function VetDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [vet, setVet] = useState({
    id: 1,
    fullName: "",
    location: "",
    kvbNumber: "",
    specialization: "",
    bio: "",
    services: [],
    photo: null,
    verificationStatus: "not_submitted",
    verificationNotes: "",
  });

  const [newService, setNewService] = useState("");

  useEffect(() => {
    console.log("📡 Fetching vet profile...");
    fetchVetProfile(1);
  }, []);

  const fetchVetProfile = async (id) => {
    try {
      setLoading(true);
      const res = await api.get(`/vets/${id}`);
      const data = res.data;

      console.log("✔ Vet profile loaded:", data);

      setVet({
        id: data.user_id,
        fullName: data.name || "",
        location: data.location || "",
        kvbNumber: data.kvb_number || "",
        specialization: data.specialization || "",
        bio: data.bio || "",
        services: data.services ? JSON.parse(data.services) : [],
        photo: data.photo_url || null,
        verificationStatus: data.verification_status || "not_submitted",
        verificationNotes: data.verification_notes || "",
      });

      setLoading(false);
    } catch (err) {
      console.log("❌ Fetch vet error:", err.response?.data || err);
      Alert.alert("Error", "Could not load profile");
      setLoading(false);
    }
  };

  const pickImage = async () => {
    console.log("🖼 Opening image picker...");
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission denied");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      console.log("✔ Selected image:", result.assets[0].uri);
      setVet((p) => ({ ...p, photo: result.assets[0].uri }));
    }
  };

  // REQUEST VERIFICATION
  const requestVerification = async () => {
    console.log("🔵 Request Verification clicked!");

    if (!vet.kvbNumber.trim()) {
      Alert.alert("Enter KVB number first");
      return;
    }

    console.log("📤 Sending verification request for KVB:", vet.kvbNumber);

    try {
      setLoading(true);

      const res = await api.post(`/vets/${vet.id}/request-verification`, {
        kvb_number: vet.kvbNumber,
      });

      console.log("✔ Verification request response:", res.data);

      setVet((p) => ({ ...p, verificationStatus: "pending" }));

      Alert.alert("Submitted", "Verification request sent");

      setLoading(false);
    } catch (err) {
      console.log("❌ Verification error:", err.response?.data || err);
      Alert.alert("Error", "Could not request verification");
      setLoading(false);
    }
  };

  // ADD SERVICE
  const addService = () => {
    console.log("➕ Add Service clicked:", newService);

    if (!newService.trim()) return;
    setVet((p) => ({
      ...p,
      services: [...p.services, newService.trim()],
    }));
    setNewService("");
  };

  // REMOVE SERVICE
  const removeService = (service) => {
    console.log("🗑 Removing Service:", service);

    setVet((p) => ({
      ...p,
      services: p.services.filter((s) => s !== service),
    }));
  };

  // SAVE PROFILE
  const saveProfile = async () => {
    console.log("💾 Save Profile clicked!");
    console.log("📦 Sending data:", vet);

    try {
      setLoading(true);

      const form = new FormData();
      form.append("name", vet.fullName);
      form.append("location", vet.location);
      form.append("kvb_number", vet.kvbNumber);
      form.append("specialization", vet.specialization);
      form.append("bio", vet.bio);
      form.append("services", JSON.stringify(vet.services));

      if (vet.photo && !vet.photo.startsWith("http")) {
        const ext = vet.photo.split(".").pop();

        form.append("photo", {
          uri: vet.photo,
          name: `photo.${ext}`,
          type: `image/${ext === "jpg" ? "jpeg" : ext}`,
        });

        console.log("📤 Uploading new photo:", vet.photo);
      }

      const res = await api.put(`/vets/${vet.id}`, form);

      console.log("✔ Save response:", res.data);

      Alert.alert("Saved", "Profile updated successfully");

      setLoading(false);
    } catch (err) {
      console.log("❌ Save profile error:", err.response?.data || err);
      Alert.alert("Error", "Could not save profile");
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.headerTitle}>Vet Dashboard</Text>
      </View>

      {loading && <ActivityIndicator size="large" color="#2A6F97" />}

      {/* PHOTO SECTION */}
      <View style={styles.profileSection}>
        <Image
          source={
            vet.photo
              ? { uri: vet.photo }
              : require("../assets/images/default-avatar.png")
          }
          style={styles.profileImage}
        />

        <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
          <Text style={styles.uploadText}>Change Photo</Text>
        </TouchableOpacity>
      </View>

      {/* VERIFICATION */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Verification Status</Text>

        <View
          style={[
            styles.badge,
            vet.verificationStatus === "verified"
              ? styles.verified
              : vet.verificationStatus === "pending"
              ? styles.pending
              : vet.verificationStatus === "rejected"
              ? styles.rejected
              : styles.notSubmitted,
          ]}
        >
          <Text style={styles.badgeText}>
            {vet.verificationStatus.toUpperCase()}
          </Text>
        </View>

        {vet.verificationStatus === "not_submitted" && (
          <TouchableOpacity
            style={styles.requestBtn}
            onPress={requestVerification}
          >
            <Text style={styles.requestText}>Request Verification</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* PROFILE INFO */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Profile Info</Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={vet.fullName}
          onChangeText={(t) => setVet((p) => ({ ...p, fullName: t }))}
        />

        <TextInput
          style={styles.input}
          placeholder="Location (Nyeri)"
          value={vet.location}
          onChangeText={(t) => setVet((p) => ({ ...p, location: t }))}
        />

        <TextInput
          style={styles.input}
          placeholder="KVB Number"
          value={vet.kvbNumber}
          onChangeText={(t) => setVet((p) => ({ ...p, kvbNumber: t }))}
        />

        <TextInput
          style={styles.input}
          placeholder="Specialization"
          value={vet.specialization}
          onChangeText={(t) => setVet((p) => ({ ...p, specialization: t }))}
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Bio"
          multiline
          value={vet.bio}
          onChangeText={(t) => setVet((p) => ({ ...p, bio: t }))}
        />
      </View>

      {/* SERVICES */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Services You Provide</Text>

        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Add service"
            value={newService}
            onChangeText={setNewService}
          />

          <TouchableOpacity style={styles.addBtn} onPress={addService}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>

        {vet.services.map((s, i) => (
          <View key={i} style={styles.serviceRow}>
            <Text>{s}</Text>
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => removeService(s)}
            >
              <Text style={{ color: "white" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
        <Text style={styles.saveText}>Save Profile</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#F8FAFF" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },

  logo: { width: 40, height: 40, marginRight: 10 },

  headerTitle: { fontSize: 22, fontWeight: "700" },

  profileSection: { alignItems: "center", marginTop: 10 },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 60,
    backgroundColor: "#ddd",
  },

  uploadBtn: {
    backgroundColor: "#EEE",
    padding: 8,
    borderRadius: 8,
    marginTop: 8,
  },

  uploadText: { fontWeight: "600" },

  section: { marginTop: 20, paddingHorizontal: 16 },

  sectionLabel: { fontSize: 18, fontWeight: "700", marginBottom: 10 },

  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDD",
    marginBottom: 12,
  },

  badge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },

  badgeText: { fontWeight: "700" },

  verified: { backgroundColor: "#CFFFE3" },
  pending: { backgroundColor: "#FFF4C2" },
  rejected: { backgroundColor: "#FFD9D9" },
  notSubmitted: { backgroundColor: "#EEE" },

  requestBtn: {
    backgroundColor: "#2563EB",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
  },

  requestText: { color: "white", textAlign: "center", fontWeight: "700" },

  row: { flexDirection: "row", alignItems: "center" },

  addBtn: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 8,
    marginLeft: 8,
  },

  addText: { color: "white", fontWeight: "700" },

  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDD",
    marginBottom: 10,
  },

  removeBtn: {
    backgroundColor: "#DC2626",
    padding: 6,
    borderRadius: 8,
  },

  saveBtn: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    margin: 20,
  },

  saveText: {
    color: "white",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
