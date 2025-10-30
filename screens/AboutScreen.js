import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import Section from '../components/Section';
import SkillTag from '../components/SkillTag';
import { useThemeColors } from '../theme';
import { profile } from '../data/profile';

// Simetris: avatar + teks center, rapi, mudah dibaca
export default function AboutScreen() {
  const c = useThemeColors();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ paddingBottom: 24 }}>
      <Header title="Tentang Saya" subtitle="Profil singkat dan keahlian" />
      <View style={[styles.hero, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Avatar uri={profile.photoUrl} size={96} />
        <Text style={[styles.name, { color: c.text }]}>{profile.name}</Text>
        <Text style={[styles.title, { color: c.subtext }]}>{profile.title}</Text>
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <Section title="Bio">
          <Text style={{ color: c.text, lineHeight: 22 }}>{profile.bio}</Text>
        </Section>

        <Section title="Keahlian">
          <View style={styles.skillsWrap}>
            {profile.skills.map((s) => (
              <SkillTag key={s} label={s} />
            ))}
          </View>
        </Section>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth
  },
  name: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '800'
  },
  title: {
    marginTop: 4,
    fontSize: 14
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  }
});