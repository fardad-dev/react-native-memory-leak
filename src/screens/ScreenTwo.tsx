/**
 * ScreenTwo
 *
 * Renders a list of 1000 ComplexButtons using the built-in FlatList
 * (no external package). Includes a header button to navigate back to ScreenOne.
 *
 * @format
 */

import React, { Fragment } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ComplexButton } from '../components/ComplexButton';

const ITEM_COUNT = 1000;

type Item = { id: string; index: number; label: string };

const DATA: Item[] = Array.from({ length: ITEM_COUNT }, (_, index) => ({
  id: `two-${index}`,
  index,
  label: `Screen Two Item ${index}`,
}));

type Props = {
  onNavigate: () => void;
};

function ScreenTwo({ onNavigate }: Props) {
  const handlePress = React.useCallback((index: number) => {
    console.log('ScreenTwo button pressed:', index);
  }, []);

  const renderItem = React.useCallback(
    ({ item }: { item: any }) => (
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
        <Text style={styles.headerTitle}>Screen Two</Text>
        <Text style={styles.headerSubtitle}>{ITEM_COUNT} complex buttons</Text>
        <Text style={styles.navButton} onPress={onNavigate}>
          ← Back to Home
        </Text>
      </View>
      <ScrollView>
        {DATA.map(item => (
          <Fragment key={keyExtractor(item)}>{renderItem({ item })}</Fragment>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e8e2e2',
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
    color: '#f5564c',
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default ScreenTwo;
