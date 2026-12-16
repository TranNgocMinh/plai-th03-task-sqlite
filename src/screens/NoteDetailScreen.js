import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import ScreenHeader from '../components/ScreenHeader';
import { COLORS, RADIUS } from '../theme';

function formatTime(isoDate) {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString('vi-VN');
}

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Chi tiết ghi chú" subtitle="Đọc nội dung và chỉnh sửa khi cần" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.note}>
          <Text style={styles.title}>{note.title}</Text>
          <Text style={styles.date}>Cập nhật lúc {formatTime(note.updatedAt)}</Text>
          <View style={styles.divider} />
          <Text style={styles.content}>{note.content}</Text>
        </View>
        <View style={styles.buttons}>
          <AppButton title="Chỉnh sửa" onPress={onEdit} style={styles.button} />
          <AppButton title="Xóa ghi chú" onPress={onDelete} variant="danger" style={styles.button} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  body: { padding: 20, paddingTop: 6, paddingBottom: 36 },
  note: { backgroundColor: COLORS.surface, borderColor: COLORS.border, borderWidth: 1, borderRadius: RADIUS.card, padding: 20, minHeight: 230 },
  title: { fontSize: 23, fontWeight: '800', color: COLORS.text, lineHeight: 31 },
  date: { fontSize: 12, color: COLORS.muted, marginTop: 9 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 17 },
  content: { fontSize: 16, color: COLORS.text, lineHeight: 25 },
  buttons: { marginTop: 18, flexDirection: 'row', gap: 10 },
  button: { flex: 1 }
});
