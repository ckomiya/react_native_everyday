import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla Principal</Text>
      <Button
        title="Ir a LazyLoad"
        onPress={() => navigation.navigate("LazyLoad")}
      />
      <Button
        title="Ir a LargeList"
        onPress={() => navigation.navigate("LargeList")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
});

export default HomeScreen;
