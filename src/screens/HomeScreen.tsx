/**
 * HomeScreen
 *
 * An empty landing page. Provides entry points to ScreenOne and ScreenTwo,
 * which can navigate back here.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  onOpenScreenOne: () => void;
  onOpenScreenTwo: () => void;
};

function HomeScreen({ onOpenScreenOne, onOpenScreenTwo }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <View style={styles.actions}>
        <Text style={styles.link} onPress={onOpenScreenOne}>
          Open Screen One →
        </Text>
        <Text style={styles.link} onPress={onOpenScreenTwo}>
          Open Screen Two →
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1c1c1e',
    marginBottom: 32,
  },
  actions: {
    alignItems: 'center',
  },
  link: {
    fontSize: 17,
    fontWeight: '600',
    color: '#4c8bf5',
    paddingVertical: 10,
  },
});

export default HomeScreen;
