import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function TaskRow({ task, onEdit, onDelete, onToggle }) {
  const done = Number(task.completed) === 1;
  return (
    <View style={styles.row}>
      <Pressable onPress={() => onToggle(task)} style={styles.checkbox}
        accessibilityRole="checkbox" accessibilityState={{ checked: done }}>
        <Text style={styles.checkText}>{done ? '✓' : '○'}</Text>
      </Pressable>
      <View style={styles.body}>
        <Text style={[styles.title, done && styles.done]}>{task.title}</Text>
        <Text style={styles.meta}>#{task.id} · {done ? 'Hoàn tất' : 'Đang làm'}</Text>
      </View>
      <Pressable onPress={() => onEdit(task)} style={styles.action} accessibilityRole="button">
        <Text style={styles.edit}>Sửa</Text>
      </Pressable>
      <Pressable onPress={() => onDelete(task)} style={styles.action} accessibilityRole="button">
        <Text style={styles.remove}>Xóa</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 8,
    borderWidth: 1, borderColor: colors.border, padding: 10, borderRadius: 12,
    backgroundColor: colors.surface },
  checkbox: { padding: 7 },
  checkText: { color: colors.primary, fontSize: 22, fontWeight: '800' },
  body: { flex: 1, minWidth: 0 },
  title: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  done: { textDecorationLine: 'line-through', color: colors.muted },
  meta: { color: colors.muted, fontSize: 11, marginTop: 4 },
  action: { paddingHorizontal: 5, paddingVertical: 8 },
  edit: { color: colors.primary, fontWeight: '800' },
  remove: { color: colors.danger, fontWeight: '800' },
});
