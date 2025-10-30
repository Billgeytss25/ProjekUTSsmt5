import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useThemeColors } from '../theme';

export default function SkillTag({ label }) {
  const c = useThemeColors();
  return (
    <View style={[styles.tag, { backgroundColor: c.tagBg, borderColor: c.border }]}>
      <Text style={[styles.text, { color: c.tagText }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth
  },
  text: {
    fontSize: 12,
    fontWeight: '600'
  }
});