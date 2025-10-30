import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors } from '../theme';

// Header simetris (judul center)
export default function Header({ title, subtitle }) {
  const c = useThemeColors();
  return (
    <View style={[styles.container, { backgroundColor: c.surface, borderBottomColor: c.border }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: c.text }]}>
        {title}
      </Text>
      {subtitle ? <Text style={[styles.subtitle, { color: c.subtext }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center'
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    textAlign: 'center'
  }
});