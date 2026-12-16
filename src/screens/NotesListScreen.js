import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import AppButton from '../components/AppButton';
import NoteCard from '../components/NoteCard';
import ScreenHeader from '../components/ScreenHeader';
import { COLORS } from '../theme';

export default function NotesListScreen({ notes, loaded, onOpen, onCreate }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase();
    const ordered = [...notes].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    return keyword
      ? ordered.filter((item) => `${item.title} ${item.content}`.toLocaleLowerCase().includes(keyword))
      : ordered;
  }, [notes, query]);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Sổ tay ghi chú"
        subtitle={`${notes.length} ghi chú · Bài thực hành TH01`}
      />
      <View style={styles.actionBar}>
        <AppButton title="+ Tạo ghi chú" onPress={onCreate} />
      </View>
      <TextInput
        style={styles.search}
        placeholder="Tìm ghi chú theo tiêu đề hoặc nội dung..."
        placeholderTextColor={COLORS.muted}
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
        accessibilityLabel="Tìm kiếm ghi chú"
      />
      {!loaded ? (
        <ActivityIndicator style={styles.loader} size="large" color={COLORS.primary} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NoteCard note={item} onPress={() => onOpen(item.id)} />}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>✍</Text>
              <Text style={styles.emptyTitle}>{notes.length === 0 ? 'Chưa có ghi chú nào' : 'Không tìm thấy ghi chú'}</Text>
              <Text style={styles.emptyHelp}>
                {notes.length === 0 ? 'Nhấn “Tạo ghi chú” để bắt đầu.' : 'Thử nhập một từ khóa khác.'}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  actionBar: { paddingHorizontal: 20, paddingBottom: 14, alignItems: 'flex-start' },
  search: {
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, minHeight: 46, borderRadius: 12,
    marginHorizontal: 20, marginBottom: 14, color: COLORS.text, fontSize: 14
  },
  list: { paddingHorizontal: 20, paddingBottom: 28, flexGrow: 1 },
  loader: { marginTop: 32 },
  empty: { alignItems: 'center', padding: 26, marginTop: 40 },
  emptyIcon: { fontSize: 38, color: COLORS.primary, marginBottom: 8 },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  emptyHelp: { textAlign: 'center', color: COLORS.muted, marginTop: 8, lineHeight: 21 }
});
