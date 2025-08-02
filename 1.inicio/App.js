import React, { useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function App() {
  const [message, setMessage] = useState("Welcome to React Native!");
  const changeMessage = () => {
    setMessage("You pressed the button!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{message}</Text>
      <Button title="Press Me" onPress={changeMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
