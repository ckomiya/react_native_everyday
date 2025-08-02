import React from "react";
import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

// Lazy import de pantallas
const HomeScreen = React.lazy(() => import("./src/screens/HomeScreen"));
const LazyLoadScreen = React.lazy(() => import("./src/screens/LazyLoadScreen"));
const LargeListScreen = React.lazy(() =>
  import("./src/screens/LargeListScreen")
);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={(props) => (
            <React.Suspense fallback={<Text>Loading...</Text>}>
              <HomeScreen {...props} />
            </React.Suspense>
          )}
        />
        <Stack.Screen
          name="LazyLoad"
          component={(props) => (
            <React.Suspense fallback={<Text>Loading...</Text>}>
              <LazyLoadScreen {...props} />
            </React.Suspense>
          )}
        />
        <Stack.Screen
          name="LargeList"
          component={(props) => (
            <React.Suspense fallback={<Text>Loading...</Text>}>
              <LargeListScreen {...props} />
            </React.Suspense>
          )}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
