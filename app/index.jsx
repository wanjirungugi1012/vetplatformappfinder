import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {
    if (!email || !password) {
      alert("Please enter email & password");
      return;
    }
    router.push("/vet-dashboard");
  };

  return (
    <View style={styles.container}>
      
      {/* LOGO */}
      <Image 
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <View style={styles.header}>
        <Text style={styles.title}>VetPlatformApp</Text>
        <Text style={styles.subtitle}>enhancing veterinary visibility</Text>
      </View>

      <View style={styles.card}>
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#888"
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#888"
        />

        <TouchableOpacity style={styles.loginBtn} onPress={loginUser}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.registerText}>Create an account</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/client-view")}>
        <Text style={{ fontSize: 18, color: "#0057D9", marginTop: 20 }}>
       View Available Vets
      </Text>
</TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9F3FF",
    paddingHorizontal: 20,
  },

  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginTop: 60,
    marginBottom: 20,
    resizeMode: "contain",
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#003366",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    marginTop: 5,
    fontSize: 14,
  },

  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  input: {
    backgroundColor: "#F2F7FF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#c9d7f2",
  },

  loginBtn: {
    backgroundColor: "#0057D9",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  loginText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },

  registerText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 15,
    color: "#0057D9",
    fontWeight: "500",
  },
});
