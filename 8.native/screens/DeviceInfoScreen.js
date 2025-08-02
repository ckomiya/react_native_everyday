import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import DeviceInfo from "react-native-device-info";

const DeviceInfoScreen = () => {
  const [batteryLevel, setBatteryLevel] = useState(null);

  const fetchBatteryLevel = async () => {
    try {
      const level = await DeviceInfo.getBatteryLevel();
      setBatteryLevel((level * 100).toFixed(0));
    } catch (error) {
      console.error("Error obteniendo batería:", error);
    }
  };

  useEffect(() => fetchBatteryLevel(), []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Device Information</Text>
      <Text style={styles.info}>
        Battery Level: {batteryLevel ? `${batteryLevel}%` : "Fetching..."}
      </Text>
      <Button title="Refresh Battery Level" onPress={fetchBatteryLevel} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  info: { fontSize: 18, marginBottom: 20, color: "#333" },
});

export default DeviceInfoScreen;
