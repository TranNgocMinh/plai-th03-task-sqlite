import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import { loadNotes, saveNotes } from './src/storage/notesStorage';
import { COLORS } from './src/theme';

function makeNoteId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// Điều hướng 3 màn hình dùng state: đủ đơn giản để sinh viên đọc và giải thích.
// Không cần thêm thư viện điều hướng cho bài thực hành TH01.
function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [route, setRoute] = useState({ name: 'list', noteId: null });

  useEffect(() => {
    let active = true;
    loadNotes()
      .then((data) => {
        if (active) setNotes(data);
      })
      .catch(() => {
        if (active) Alert.alert('Không đọc được dữ liệu', 'Ứng dụng sẽ mở danh sách trống.');
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveNotes(notes).catch(() => {
      Alert.alert('Chưa lưu được ghi chú', 'Vui lòng kiểm tra dung lượng thiết bị và thử lại.');
    });
  }, [notes, loaded]);

  const selectedNote = useMemo(
    () => notes.find((item) => item.id === route.noteId) || null,
    [notes, route.noteId]
  );

  const goList = useCallback(() => setRoute({ name: 'list', noteId: null }), []);
  const goDetail = useCallback((id) => setRoute({ name: 'detail', noteId: id }), []);
  const goCreate = useCallback(() => setRoute({ name: 'form', noteId: null }), []);
  const goEdit = useCallback((id) => setRoute({ name: 'form', noteId: id }), []);

  function handleSave({ title, content }) {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) {
      Alert.alert('Thiếu nội dung', 'Hãy nhập tiêu đề và nội dung ghi chú.');
      return;
    }

    const now = new Date().toISOString();
    if (route.noteId) {
      const id = route.noteId;
      setNotes((current) => current.map((note) =>
        note.id === id ? { ...note, title: cleanTitle, content: cleanContent, updatedAt: now } : note
      ));
      goDetail(id);
      return;
    }

    const id = makeNoteId();
    const newNote = { id, title: cleanTitle, content: cleanContent, createdAt: now, updatedAt: now };
    setNotes((current) => [newNote, ...current]);
    goDetail(id);
  }

  function handleDelete(id) {
    Alert.alert('Xóa ghi chú?', 'Ghi chú đã xóa sẽ không thể khôi phục.', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa', style: 'destructive', onPress: () => {
          setNotes((current) => current.filter((note) => note.id !== id));
          goList();
        }
      }
    ]);
  }

  let screen;
  if (route.name === 'detail' && selectedNote) {
    screen = (
      <NoteDetailScreen
        note={selectedNote}
        onBack={goList}
        onEdit={() => goEdit(selectedNote.id)}
        onDelete={() => handleDelete(selectedNote.id)}
      />
    );
  } else if (route.name === 'form') {
    screen = (
      <NoteFormScreen
        note={selectedNote}
        onCancel={selectedNote ? () => goDetail(selectedNote.id) : goList}
        onSave={handleSave}
      />
    );
  } else {
    screen = (
      <NotesListScreen
        notes={notes}
        loaded={loaded}
        onOpen={goDetail}
        onCreate={goCreate}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'left', 'bottom']}>
      <StatusBar style="dark" backgroundColor={COLORS.background} />
      <View style={styles.screen}>{screen}</View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NotesApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  screen: { flex: 1 }
});
