/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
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
  // Manual navigation: a piece of state decides which screen is mounted.
  const [screen, setScreen] = React.useState<ScreenName>('home');

  const goToHome = React.useCallback(() => {
    setScreen('home');
  }, []);
  const goToOne = React.useCallback(() => setScreen('one'), []);
  const goToTwo = React.useCallback(() => setScreen('two'), []);

  return (
    <View style={[styles.container]}>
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
    paddingTop: 50,
  },
});

export default App;
