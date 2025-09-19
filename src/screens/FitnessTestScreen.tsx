import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function FitnessTestScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Placeholder instead of Camera */}
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>📷 Camera Disabled</Text>
      </View>

      <View style={styles.overlay}>
        <Text style={styles.overlayText}>Fitness Test</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            Alert.alert("Test Skipped", "Going to Result Screen...");
            navigation?.navigate("ResultScreen");
          }}
        >
          <Text style={styles.buttonText}>Go to Results</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { marginTop: 15, backgroundColor: "green" }]}
          onPress={() => {
            Alert.alert("Returning Home", "Going back to Home Screen...");
            navigation?.navigate("Home");
          }}
        >
          <Text style={styles.buttonText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#777",
    fontSize: 18,
    fontStyle: "italic",
  },
  overlay: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    alignItems: "center",
  },
  overlayText: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 10,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
