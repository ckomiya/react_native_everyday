import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

const LargeListScreen = () => {
  const data = Array.from({ length: 1000 }, (_, index) => `Item ${index + 1}`);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  itemText: {
    fontSize: 16,
  },
});

export default LargeListScreen;
