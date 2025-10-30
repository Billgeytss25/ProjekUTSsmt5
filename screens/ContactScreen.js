import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import Header from '../components/Header';
import ContactButton from '../components/ContactButton';
import { useThemeColors } from '../theme';
import { profile } from '../data/profile';

export default function ContactScreen() {
  const c = useThemeColors();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }}>
      <Header title="Kontak" subtitle="Hubungi saya melalui tautan berikut" />
      <View style={styles.container}>
        <ContactButton icon="mail" label="Email" url={`mailto:${profile.contacts.email}`} />
        <ContactButton icon="logo-linkedin" label="LinkedIn" url={profile.contacts.linkedin} />
        <ContactButton icon="logo-github" label="GitHub" url={profile.contacts.github} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  }
});