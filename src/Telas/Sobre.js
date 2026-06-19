import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏠</Text>
      <Text style={styles.titulo}>Home</Text>
      <View style={styles.card}>
        <Text style={styles.texto}>
          Bem-vindo ao app! Aqui você pode navegar tanto pelas{" "}
          <Text style={styles.destaque}>abas</Text> (embaixo) quanto pelo{" "}
          <Text style={styles.destaque}>menu lateral</Text> (deslize da esquerda).
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF4FF",
    padding: 24,
  },
  emoji: { fontSize: 64, marginBottom: 10 },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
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
  texto: { fontSize: 15, color: "#333", textAlign: "center", lineHeight: 22 },
  destaque: { fontWeight: "bold", color: "#1565C0" },
});