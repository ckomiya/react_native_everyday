// 🚨 IMPORTANTE: debe ir en la primera línea del archivo, antes que cualquier otro import
import "react-native-gesture-handler";

import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AnimationScreen from "./src/screens/AnimationScreen";
import SecurityScreen from "./src/screens/SecurityScreen";
import UIScreen from "./src/screens/UIScreen"; // 👈 Importación agregada

export default function App() {
  const Stack = createNativeStackNavigator();

  
  
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="UI"
        screenOptions={{
          headerTitleAlign: "center",
          contentStyle: { backgroundColor: "#fff" },
        }}
      >
        <Stack.Screen
          name="Animation"
          component={AnimationScreen}
          options={{ title: "Animaciones (Demo)" }}
        />
        <Stack.Screen
          name="Security"
          component={SecurityScreen}
          options={{ title: "Seguridad" }}
        />
        <Stack.Screen
          name="UI"
          component={UIScreen}
          options={{ title: "UI Example" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
