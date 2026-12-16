import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../theme';

function formatDate(isoDate) {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('vi-VN');
}

// Component tái sử dụng khi hiển thị mỗi ghi chú trong danh sách.
export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Xem ghi chú ${note.title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <Text style={styles.title} numberOfLines={1}>{note.title}</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>{note.content}</Text>
      <Text style={styles.date}>Cập nhật: {formatDate(note.updatedAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.card,
    borderColor: COLORS.border, borderWidth: 1,
    padding: 16, marginBottom: 12
  },
  pressed: { opacity: 0.78 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 17, fontWeight: '700', color: COLORS.text, flex: 1 },
  arrow: { fontSize: 24, color: COLORS.primary },
  preview: { color: COLORS.muted, fontSize: 14, lineHeight: 21, marginTop: 8 },
  date: { color: COLORS.muted, fontSize: 12, marginTop: 12 }
});
