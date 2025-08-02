import React from "react";
import { View, Text, StyleSheet } from "react-native";



const HeavyComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is a heavy component loaded lazily!</Text>
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#eef",
    margin: 20,
    borderRadius: 10,
  },
  text: {
    fontSize: 18,
  },
});

export default HeavyComponent;
