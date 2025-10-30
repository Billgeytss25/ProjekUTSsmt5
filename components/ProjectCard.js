import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '../theme';

export default function ProjectCard({ project }) {
  const c = useThemeColors();

  const open = async (url) => {
    if (!url) return Alert.alert('Tidak ada tautan', 'URL belum disediakan.');
    const can = await Linking.canOpenURL(url);
    if (can) Linking.openURL(url);
    else Alert.alert('Gagal membuka tautan', url);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: c.surface, borderColor: c.border, shadowColor: c.cardShadow }
      ]}
    >
      <Image source={{ uri: project.image }} style={styles.image} accessibilityLabel={`Gambar proyek ${project.title}`} />
      <View style={styles.body}>
        <Text style={[styles.title, { color: c.text }]}>{project.title}</Text>
        <Text style={[styles.desc, { color: c.subtext }]}>{project.description}</Text>
        <View style={styles.techRow}>
          {project.tech.map((t) => (
            <View key={t} style={[styles.techTag, { backgroundColor: c.tagBg, borderColor: c.border }]}>
              <Text style={[styles.techText, { color: c.tagText }]}>{t}</Text>
            </View>
          ))}
        </View>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Buka repository"
            onPress={() => open(project.repoUrl)}
            android_ripple={{ color: c.tagBg }}
            style={[styles.button, { borderColor: c.primary }]}
          >
            <Ionicons name="logo-github" size={18} color={c.primary} />
            <Text style={[styles.buttonText, { color: c.primary }]}>Repo</Text>
          </Pressable>

          {project.demoUrl ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Buka demo"
              onPress={() => open(project.demoUrl)}
              android_ripple={{ color: c.tagBg }}
              style={[styles.button, { borderColor: c.primary }]}
            >
              <Ionicons name="play-circle-outline" size={18} color={c.primary} />
              <Text style={[styles.buttonText, { color: c.primary }]}>Demo</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },
  image: { width: '100%', height: 160 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: '700' },
  desc: { marginTop: 6, fontSize: 14, lineHeight: 20 },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  techTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    marginRight: 6,
    marginBottom: 6
  },
  techText: { fontSize: 11, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 12, marginTop: 12 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1
  },
  buttonText: { fontSize: 13, fontWeight: '700' }
});