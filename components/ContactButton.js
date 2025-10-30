import React from 'react';
import { Pressable, Text, StyleSheet, View, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '../theme';

export default function ContactButton({ icon, label, url }) {
  const c = useThemeColors();

  const onPress = async () => {
    try {
      const can = await Linking.canOpenURL(url);
      if (can) Linking.openURL(url);
      else Alert.alert('Tidak bisa membuka tautan', url);
    } catch (e) {
      Alert.alert('Error', 'Gagal membuka tautan.');
    }
  };

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: c.tagBg }}
      style={({ pressed }) => [
        styles.container,
        { borderColor: c.border, backgroundColor: pressed ? c.tagBg : c.surface }
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Buka ${label}`}
    >
      <Ionicons name={icon} size={20} color={c.primary} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.label, { color: c.text }]}>{label}</Text>
        <Text style={[styles.sub, { color: c.subtext }]} numberOfLines={1}>
          {url.replace('mailto:', '')}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={c.subtext} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10
  },
  label: {
    fontSize: 15,
    fontWeight: '700'
  },
  sub: {
    fontSize: 12,
    marginTop: 2
  }
});