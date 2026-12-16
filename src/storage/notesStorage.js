import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@plai_th01_notes_v1';

export async function loadNotes() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Dữ liệu ghi chú không hợp lệ');
  // Không đưa dữ liệu lưu lỗi định dạng trực tiếp vào giao diện.
  return parsed.filter((item) =>
    item && typeof item.id === 'string' &&
    typeof item.title === 'string' && typeof item.content === 'string'
  );
}

export async function saveNotes(notes) {
  if (!Array.isArray(notes)) throw new Error('Danh sách ghi chú không hợp lệ');
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
