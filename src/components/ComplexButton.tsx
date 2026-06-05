/**
 * ComplexButton
 *
 * A deliberately "heavy" button built manually (no UI package).
 * Each instance renders a multi-layered layout: an icon badge, a title,
 * a subtitle, a trailing meta column and a thin progress bar. This makes
 * the component expensive enough that rendering 1000 of them is a real
 * stress test for the list.
 *
 * @format
 */

import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
} from 'react-native';

type Props = {
  index: number;
  label: string;
  onPress: (index: number) => void;
};

function ComplexButtonBase({ index, label, onPress }: Props) {
  const handlePress = React.useCallback(
    (_event: GestureResponderEvent) => {
      onPress(index);
    },
    [index, onPress],
  );

  // A few derived values so each button looks a little different.
  const hue = (index * 37) % 360;
  const badgeColor = `hsl(${hue}, 70%, 55%)`;
  const progress = `${(index * 13) % 100}%` as const;
  const initials = label
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <View style={[styles.badge, { backgroundColor: badgeColor }]}>
        <Text style={styles.badgeText}>{initials}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {label}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          Tap to interact with item #{index}
        </Text>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: progress }]} />
        </View>
      </View>

      <View style={styles.meta}>
        <Text style={styles.metaValue}>#{index}</Text>
        <Text style={styles.metaCaption}>id</Text>
        <View style={styles.chevron} />
      </View>
    </Pressable>
  );
}

// Memoized so list rows don't re-render unless their props change.
export const ComplexButton = React.memo(ComplexButtonBase);

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e2e8',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonPressed: {
    backgroundColor: '#f1f1f6',
    transform: [{ scale: 0.98 }],
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  subtitle: {
    fontSize: 12,
    color: '#8e8e93',
    marginTop: 2,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ececf1',
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#4c8bf5',
  },
  meta: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3a3a3c',
  },
  metaCaption: {
    fontSize: 10,
    color: '#c7c7cc',
    textTransform: 'uppercase',
  },
  chevron: {
    width: 8,
    height: 8,
    marginTop: 6,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: '#c7c7cc',
    transform: [{ rotate: '45deg' }],
  },
});
