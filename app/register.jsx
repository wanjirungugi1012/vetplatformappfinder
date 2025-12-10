import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(null); // NEW: store selected role

  const registerUser = () => {
    if (!fullName || !email || !password || !role) {
      alert("All fields including role selection are required");
      return;
    }

    alert("🎉 Registration Successful!");

    if (role === "vet") {
      router.push("/vet-dashboard");
    } else if (role === "admin") {
      router.push("/admin-dashboard");
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join the Nyeri Vet Community</Text>
      </View>

      <View style={styles.card}>
        <TextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
          placeholderTextColor="#888"
        />

        <TextInput
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#888"
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#888"
        />

        {/* ROLE SELECTION */}
        <Text style={styles.label}>Select Account Type</Text>

        <View style={styles.roleContainer}>
          <TouchableOpacity
            style={[styles.roleBtn, role === "vet" && styles.roleSelected]}
            onPress={() => setRole("vet")}
          >
            <Text style={styles.roleText}>Vet</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleBtn, role === "admin" && styles.roleSelected]}
            onPress={() => setRole("admin")}
          >
            <Text style={styles.roleText}>Admin</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.btn} onPress={registerUser}>
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={styles.loginText}>Already have an account? Login</Text>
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

  header: {
    marginTop: 80,
    marginBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003366",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginTop: 5,
  },

  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 18,
    elevation: 5,
  },

  input: {
    backgroundColor: "#F2F7FF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#c9d7f2",
    marginBottom: 15,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#003366",
    marginBottom: 10,
  },

  roleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  roleBtn: {
    flex: 1,
    backgroundColor: "#F2F7FF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#c9d7f2",
    marginHorizontal: 5,
  },

  roleSelected: {
    backgroundColor: "#009688",
    borderColor: "#00796b",
  },

  roleText: {
    color: "#003366",
    fontWeight: "600",
  },

  btn: {
    backgroundColor: "#009688",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  loginText: {
    marginTop: 20,
    textAlign: "center",
    color: "#0057D9",
    fontSize: 15,
    fontWeight: "500",
  },
});
