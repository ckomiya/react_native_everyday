import React from "react";
import { View, StyleSheet } from "react-native";
import { Button, Card, Text } from "react-native-paper";

export default function UIScreen() {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="React Native Ecosystem" />
        <Card.Content>
          <Text style={styles.text}>
            ¡Aprovecha librerías como React Native Paper para una UI hermosa!
          </Text>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained" onPress={() => alert("¡Botón presionado!")}>
            Presióname
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "90%",
    padding: 10,
  },
  text: {
    marginBottom: 10,
    fontSize: 16,
  },
});
