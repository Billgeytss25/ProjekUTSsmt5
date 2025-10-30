import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useThemeColors } from '../theme';

export default function Avatar({ uri, size = 96, accessibilityLabel = 'Foto profil' }) {
  const c = useThemeColors();
  const [imgUri, setImgUri] = useState(uri);

  return (
    <View style={[styles.wrapper, { width: size + 8, height: size + 8, borderColor: c.primary }]}>
      <Image
        source={{ uri: imgUri }}
        accessibilityLabel={accessibilityLabel}
        style={[styles.image, { width: size, height: size }]}
        onError={() =>
          setImgUri(
            'bluegradient.jpg'
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    borderWidth: 2
  },
  image: {
    borderRadius: 999
  }
});