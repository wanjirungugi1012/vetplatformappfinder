import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import API from "../services/api";

export default function ClientView() {
  const router = useRouter();
  const [vets, setVets] = useState([]);

  useEffect(() => {
    loadVets();
  }, []);

  const loadVets = async () => {
    try {
      const res = await API.get("/vets");   // BACKEND
      setVets(res.data);
    } catch (error) {
      console.log("Backend error → Using sample data");

      // SAMPLE vets to display when backend isn't ready
      setVets([
        {
          id: 1,
          fullName: "Dr. Jane Mwangi",
          specialty: "Pet Surgery",
          location: "Nyeri",
          rating: 4.9,
          phone: "0745123456",
          photo: "https://placehold.co/200x200?text=Dr+Jane",
        },
        {
          id: 2,
          fullName: "Dr. Kelvin Njoroge",
          specialty: "Livestock Vet",
          location: "Nyeri Town",
          rating: 4.7,
          phone: "0711223344",
          photo: "https://placehold.co/200x200?text=Dr+Kelvin",
        },
      ]);
    }
  };

  const callVet = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const renderVet = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/vet-details?id=${item.id}`)}
    >
      <Image
        source={{ uri: item.photo }}
        style={styles.photo}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.fullName}</Text>
        <Text style={styles.specialty}>{item.specialty}</Text>
        <Text style={styles.location}> {item.location}</Text>
        <Text style={styles.rating}> {item.rating}</Text>
      </View>

      <TouchableOpacity
        style={styles.callBtn}
        onPress={() => callVet(item.phone)}
      >
        <Text style={styles.callText}> Call</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Available Veterinarians</Text>

      <FlatList
        data={vets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderVet}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F8FF",
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#003366",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
    elevation: 3,
    alignItems: "center",
  },
  photo: {
    width: 70,
    height: 70,
    borderRadius: 40,
    marginRight: 10,
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#003366",
  },
  specialty: {
    color: "#555",
    fontSize: 14,
  },
  location: {
    color: "#777",
    marginTop: 3,
  },
  rating: {
    marginTop: 4,
    color: "#ffaa00",
    fontWeight: "bold",
  },
  callBtn: {
    backgroundColor: "#009688",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  callText: {
    color: "white",
    fontWeight: "bold",
  },
});
