import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

export default function AnimationScreen() {
  const ballPosition = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: ballPosition.value }],
    };
  });

  const startAnimation = () => {
    ballPosition.value = withSpring(ballPosition.value === 0 ? -200 : 0, {
      damping: 10,
      stiffness: 100,
    });
  };

  return (
    <View style={styles.container} onTouchStart={startAnimation}>
      <Animated.View style={[styles.ball, animatedStyle]} />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  ball: {
    width: 50,
    height: 50,
    backgroundColor: 'blue',
    borderRadius: 25,
  },
});
