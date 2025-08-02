import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { Provider, useSelector, useDispatch } from "react-redux";
import store, { increment, reset } from "./src/store";

const CounterApp = () => {
  const counter = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Counter App with Redux</Text>
      <Text style={styles.counter}>{counter}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Incrementar" onPress={() => dispatch(increment())} />
        <Button
          title="Reiniciar"
          onPress={() => dispatch(reset())}
          color="red"
        />
      </View>
    </View>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <CounterApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  counter: {
    fontSize: 48,
    marginVertical: 20,
    color: "#333",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "50%",
  },
});
