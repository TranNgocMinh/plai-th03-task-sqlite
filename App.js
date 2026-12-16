import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator, Alert, FlatList, Platform, Pressable, StatusBar,
  StyleSheet, Text, TextInput, View,
} from 'react-native';
import {
  deleteTask, insertTask, loadTasks, setTaskCompleted, updateTask,
} from './src/db/tasksDb';
import TaskRow from './src/components/TaskRow';
import { colors } from './src/theme';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const refreshTasks = useCallback(async () => {
    const rows = await loadTasks();
    setTasks(rows);
    setError('');
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      setLoading(true);
      try {
        const rows = await loadTasks();
        if (active) { setTasks(rows); setError(''); }
      } catch (caught) {
        if (active) setError('Không thể mở hoặc đọc SQLite.');
      } finally {
        if (active) setLoading(false);
      }
    }
    bootstrap();
    return () => { active = false; };
  }, []);

  async function runMutation(work) {
    setBusy(true);
    try {
      await work();
      await refreshTasks();
    } catch (caught) {
      setError('Lỗi thao tác SQLite. Vui lòng thử lại.');
      Alert.alert('Lỗi SQLite', 'Không lưu được thay đổi.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSave() {
    const clean = title.trim();
    if (!clean) {
      Alert.alert('Dữ liệu không hợp lệ', 'Tên công việc không được để trống.');
      return;
    }
    if (clean.length > 120) {
      Alert.alert('Dữ liệu không hợp lệ', 'Tên công việc tối đa 120 ký tự.');
      return;
    }
    await runMutation(async () => {
      if (editingId !== null) await updateTask(editingId, clean);
      else await insertTask(clean);
      setTitle('');
      setEditingId(null);
    });
  }

  function handleEdit(task) {
    setTitle(task.title);
    setEditingId(task.id);
  }

  function handleDelete(task) {
    Alert.alert('Xóa công việc?', `Bạn muốn xóa "${task.title}"?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => runMutation(() => deleteTask(task.id)) },
    ]);
  }

  async function handleToggle(task) {
    await runMutation(() => setTaskCompleted(task.id, Number(task.completed) !== 1));
  }

  function cancelEdit() { setTitle(''); setEditingId(null); }

  const visibleTasks = useMemo(() => {
    const searchText = query.trim().toLocaleLowerCase();
    return tasks.filter((task) => task.title.toLocaleLowerCase().includes(searchText));
  }, [query, tasks]);

  return (
    <View style={styles.page}>
      <StatusBar backgroundColor={colors.bg} barStyle="dark-content" />
      <Text style={styles.eyebrow}>PLAI / TH03 / SQLITE</Text>
      <Text style={styles.heading}>Công việc cá nhân</Text>
      <Text style={styles.subheading}>CRUD trên SQLite của thiết bị — không cần Internet.</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input} placeholder="Tên công việc..." placeholderTextColor={colors.muted}
          value={title} onChangeText={setTitle} maxLength={130}
          accessibilityLabel="Nhập tên công việc"
        />
        <Pressable style={[styles.button, busy && styles.disabled]}
          onPress={handleSave} disabled={busy || loading} accessibilityRole="button">
          <Text style={styles.buttonText}>{editingId !== null ? 'Lưu sửa' : 'Thêm'}</Text>
        </Pressable>
      </View>
      {editingId !== null && <Pressable onPress={cancelEdit} style={styles.cancel}>
        <Text style={styles.cancelText}>Hủy chỉnh sửa</Text>
      </Pressable>}
      <TextInput
        style={styles.search} placeholder="Tìm kiếm công việc..." placeholderTextColor={colors.muted}
        value={query} onChangeText={setQuery} accessibilityLabel="Tìm kiếm công việc"
      />
      <Text style={styles.meta}>{visibleTasks.length} / {tasks.length} công việc</Text>
      {loading && <ActivityIndicator color={colors.primary} style={styles.spinner} />}
      {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
      <FlatList
        data={visibleTasks} keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TaskRow task={item} onEdit={handleEdit} onDelete={handleDelete} onToggle={handleToggle} />
        )}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={!loading ? <Text style={styles.empty}>
          Không có công việc phù hợp. Hãy thêm công việc mới.
        </Text> : null}
      />
      <Pressable style={styles.reload} onPress={() => runMutation(refreshTasks)} disabled={busy}>
        <Text style={styles.reloadText}>Đọc lại dữ liệu SQLite</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 26) + 12 : 56,
    backgroundColor: colors.bg },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primary },
  heading: { fontSize: 24, color: colors.ink, fontWeight: '800', marginTop: 8 },
  subheading: { fontSize: 13, color: colors.muted, marginTop: 4, marginBottom: 15 },
  form: { flexDirection: 'row', gap: 9, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 11, backgroundColor: colors.surface, color: colors.ink },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '800' },
  disabled: { opacity: 0.55 },
  cancel: { marginTop: 7 },
  cancelText: { color: colors.muted, fontWeight: '700' },
  search: { backgroundColor: colors.surface, marginTop: 15, borderWidth: 1,
    borderColor: colors.border, borderRadius: 10, padding: 11, color: colors.ink },
  meta: { color: colors.muted, fontSize: 12, marginVertical: 9 },
  spinner: { marginBottom: 10 },
  error: { backgroundColor: '#fff1eb', color: colors.danger, padding: 10, borderRadius: 8,
    marginBottom: 10 },
  list: { flexGrow: 1, paddingBottom: 24 },
  empty: { textAlign: 'center', color: colors.muted, padding: 22 },
  reload: { alignSelf: 'center', padding: 12 },
  reloadText: { fontSize: 12, color: colors.primary, fontWeight: '700' },
});
