import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import AppButton from '../components/AppButton';
import ScreenHeader from '../components/ScreenHeader';
import { COLORS } from '../theme';

export default function NoteFormScreen({ note, onCancel, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const canSave = title.trim().length > 0 && content.trim().length > 0;

  useEffect(() => {
    setTitle(note?.title || '');
    setContent(note?.content || '');
  }, [note?.id]);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader
        title={note ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
        subtitle="Nhập tiêu đề và nội dung cần lưu"
        onBack={onCancel}
      />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Tiêu đề <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.titleInput}
          placeholder="Ví dụ: Ôn tập React Native"
          placeholderTextColor={COLORS.muted}
          value={title}
          onChangeText={setTitle}
          maxLength={100}
          accessibilityLabel="Tiêu đề ghi chú"
          returnKeyType="next"
        />
        <Text style={styles.counter}>{title.length}/100</Text>
        <Text style={styles.label}>Nội dung <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.contentInput}
          placeholder="Viết nội dung ghi chú của bạn..."
          placeholderTextColor={COLORS.muted}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          accessibilityLabel="Nội dung ghi chú"
        />
        <View style={styles.actions}>
          <AppButton title="Hủy" onPress={onCancel} variant="outline" style={styles.button} />
          <AppButton
            title={note ? 'Lưu thay đổi' : 'Lưu ghi chú'}
            onPress={() => onSave({ title, content })}
            disabled={!canSave}
            style={styles.button}
          />
        </View>
        <Text style={styles.help}>Ghi chú được lưu cục bộ trên thiết bị, không cần tài khoản hay kết nối Internet.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  form: { paddingHorizontal: 20, paddingTop: 4, paddingBottom: 42 },
  label: { color: COLORS.text, fontWeight: '700', fontSize: 14, marginBottom: 9 },
  required: { color: COLORS.danger },
  titleInput: {
    backgroundColor: COLORS.surface, borderColor: COLORS.border, borderWidth: 1,
    minHeight: 50, borderRadius: 12, padding: 14, fontSize: 16, color: COLORS.text
  },
  counter: { alignSelf: 'flex-end', color: COLORS.muted, fontSize: 12, marginTop: 5, marginBottom: 20 },
  contentInput: {
    backgroundColor: COLORS.surface, borderColor: COLORS.border, borderWidth: 1,
    minHeight: 220, borderRadius: 12, padding: 14, fontSize: 16, lineHeight: 24, color: COLORS.text
  },
  actions: { flexDirection: 'row', gap: 10, marginTop: 22 },
  button: { flex: 1 },
  help: { fontSize: 12, color: COLORS.muted, lineHeight: 19, marginTop: 19 }
});
