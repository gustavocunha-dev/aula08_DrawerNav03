import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Contato() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>📞</Text>
      <Text style={styles.titulo}>Contato</Text>
      <View style={styles.card}>
        <Text style={styles.linha}>📧 email@exemplo.com</Text>
        <Text style={styles.linha}>📱 (41) 99999-9999</Text>
        <Text style={styles.linha}>📍 Curitiba, PR</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8F5E9",
    padding: 24,
  },
  emoji: { fontSize: 64, marginBottom: 10 },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  linha: { fontSize: 16, color: "#333", marginBottom: 10, textAlign: "center" },
});