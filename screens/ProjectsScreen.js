import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../components/Header';
import ProjectCard from '../components/ProjectCard';
import { useThemeColors } from '../theme';
import { projects } from '../data/projects';

// Asimetris: kartu dengan gambar + teks (hirarki visual jelas)
export default function ProjectsScreen() {
  const c = useThemeColors();

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <Header title="Proyek Saya" subtitle="Kumpulan karya yang pernah dikerjakan" />
      <FlatList
        contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProjectCard project={item} />}
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        ListEmptyComponent={<Text style={[styles.empty, { color: c.subtext }]}>Belum ada proyek.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    textAlign: 'center',
    marginTop: 24
  }
});