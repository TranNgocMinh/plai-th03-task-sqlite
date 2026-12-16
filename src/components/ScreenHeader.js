import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';

export default function ScreenHeader({ title, subtitle, onBack, action }) {
  return (
    <View style={styles.wrap}>
      {onBack ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Quay lại" onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>‹  Quay lại</Text>
        </Pressable>
      ) : null}
      <View style={styles.heading}>
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {action || null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 18, paddingHorizontal: 20, paddingBottom: 16 },
  back: { alignSelf: 'flex-start', minHeight: 35, justifyContent: 'center' },
  backText: { color: COLORS.primary, fontSize: 15, fontWeight: '700' },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titleWrap: { flex: 1 },
  title: { fontSize: 26, lineHeight: 33, fontWeight: '800', color: COLORS.text },
  subtitle: { color: COLORS.muted, fontSize: 13, marginTop: 4 }
});
