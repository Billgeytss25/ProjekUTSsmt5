import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors } from '../theme';

export default function Section({ title, children, style }) {
  const c = useThemeColors();
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, { color: c.text }]}>{title}</Text>
      <View style={[styles.line, { backgroundColor: c.primary }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  line: { width: 36, height: 3, borderRadius: 2, marginTop: 6 },
  content: { marginTop: 10 }
});