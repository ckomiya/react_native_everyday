import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import * as SecureStore from "expo-secure-store"; // 👈 Corrección aquí

export default function SecurityScreen() {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [retrievedValue, setRetrievedValue] = useState("");

  const storeData = async () => {
    try {
      await SecureStore.setItemAsync(key, value);
      alert("¡Datos almacenados de forma segura!");
    } catch (error) {
      console.error("Error al almacenar datos:", error);
    }
  };

  const retrieveData = async () => {
    try {
      const result = await SecureStore.getItemAsync(key);
      setRetrievedValue(result || "No se encontraron datos");
    } catch (error) {
      console.error("Error al recuperar datos:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Almacenamiento Seguro de Datos</Text>
      <TextInput
        style={styles.input}
        placeholder="Clave"
        value={key}
        onChangeText={setKey}
      />
      <TextInput
        style={styles.input}
        placeholder="Valor"
        value={value}
        onChangeText={setValue}
      />
      <Button title="Guardar Datos" onPress={storeData} />
      <Button title="Recuperar Datos" onPress={retrieveData} />
      <Text style={styles.result}>Valor Recuperado: {retrievedValue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
  },
});
