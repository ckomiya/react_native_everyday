import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Título de cabecera */}
      <Text style={styles.header}>Bienvenido a Mi App</Text>

      {/* Foto de perfil */}
      <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} // Imagen de ejemplo
        style={styles.image}
      />

      {/* Descripción */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          ¡Esta es una app simple construida con React Native! Estamos usando
          los componentes View, Text e Image para estructurar esta pantalla.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50, // Imagen circular
    marginBottom: 20,
  },
  descriptionContainer: {
    marginTop: 10,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },
});
