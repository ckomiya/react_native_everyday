import React, { Suspense } from "react";
import { View, Text, StyleSheet } from "react-native";

const HeavyComponent = React.lazy(() => import("../components/HeavyComponent"));
//import HeavyComponent from "../components/HeavyComponent";

const LazyLoadScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lazy Load Example</Text>
      <Suspense fallback={<Text>Loading...</Text>}>
        <HeavyComponent />
      </Suspense>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default LazyLoadScreen;
