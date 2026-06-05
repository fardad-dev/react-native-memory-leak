/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import ScreenOne from './src/screens/ScreenOne';
import ScreenTwo from './src/screens/ScreenTwo';
import { runGCTest } from './src/gcTest';

type ScreenName = 'home' | 'one' | 'two';

function App() {
  return (
    <>
      <AppContent />
    </>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  // Manual navigation: a piece of state decides which screen is mounted.
  const [screen, setScreen] = React.useState<ScreenName>('home');

  const goToHome = React.useCallback(() => {
    setScreen('home');
  }, []);
  const goToOne = React.useCallback(() => setScreen('one'), []);
  const goToTwo = React.useCallback(() => setScreen('two'), []);

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      {screen === 'home' && (
        <HomeScreen onOpenScreenOne={goToOne} onOpenScreenTwo={goToTwo} />
      )}
      {screen === 'one' && <ScreenOne onNavigate={goToHome} />}
      {screen === 'two' && <ScreenTwo onNavigate={goToHome} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
