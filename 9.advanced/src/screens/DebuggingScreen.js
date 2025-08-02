import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function DebuggingScreen() {
  const [counter, setCounter] = useState(0);

  const incrementCounter = () => {
    console.log("Increment button pressed"); // Registrar evento
    setCounter(counter + 1);
    console.log("Counter updated:", counter + 1); // Registrar nuevo valor
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debugging Example</Text>
      <Text style={styles.counter}>Counter: {counter}</Text>
      <Button title="Increment" onPress={incrementCounter} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  counter: {
    fontSize: 18,
    marginVertical: 10,
  },
});
