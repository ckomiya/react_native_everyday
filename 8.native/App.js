/*
import React from "react";
import DebuggingScreen from "./src/screens/DebuggingScreen";

export default function App() {
  return <DebuggingScreen />;
}
*/

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import DeviceInfoScreen from "./src/screens/DeviceInfoScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DeviceInfo">
        <Stack.Screen
          name="DeviceInfo"
          component={DeviceInfoScreen}
          options={{ title: "Device Info" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

