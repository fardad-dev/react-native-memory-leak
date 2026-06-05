/**
 * ScreenOne
 *
 * Renders a list of 1000 ComplexButtons using the built-in FlatList
 * (no external package). Includes a header button to navigate to ScreenTwo.
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { ComplexButton } from '../components/ComplexButton';

const ITEM_COUNT = 1000;

type Item = { id: string; index: number; label: string };

type Props = {
  onNavigate: () => void;
};

function ScreenOne({ onNavigate }: Props) {
  const [DATA] = useState<Item[]>(() =>
    Array.from({ length: ITEM_COUNT }, (_, index) => ({
      id: `one-${index}`,
      index,
      label: `Screen One Item ${index}`,
    })),
  );
  useEffect(() => {
    return () => {
      console.log('unmounted');
    };
  }, []);

  const handlePress = React.useCallback((index: number) => {
    // Placeholder interaction — kept cheap so it doesn't skew list perf.
    console.log('ScreenOne button pressed:', index);
  }, []);

  const renderItem = React.useCallback<ListRenderItem<Item>>(
    ({ item }) => (
      <ComplexButton
        index={item.index}
        label={item.label}
        onPress={handlePress}
      />
    ),
    [handlePress],
  );

  const keyExtractor = React.useCallback((item: Item) => item.id, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Screen One</Text>
        <Text style={styles.headerSubtitle}>{ITEM_COUNT} complex buttons</Text>
        <Text style={styles.navButton} onPress={onNavigate}>
          ← Back to Home
        </Text>
      </View>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={11}
        removeClippedSubviews
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5fa',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e2e8',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1c1c1e',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8e8e93',
    marginTop: 2,
  },
  navButton: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#4c8bf5',
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default ScreenOne;
