// Kiểm tra tĩnh cơ bản; không thay thế việc mở ứng dụng trên thiết bị.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const required = [
  'package.json', 'app.json', 'index.js', 'App.js', 'README.md',
  'src/screens/NotesListScreen.js', 'src/screens/NoteDetailScreen.js',
  'src/screens/NoteFormScreen.js', 'src/components/NoteCard.js',
  'src/components/AppButton.js', 'src/components/ScreenHeader.js',
  'src/storage/notesStorage.js', 'src/theme.js'
];
for (const f of required) assert.ok(fs.existsSync(path.join(root, f)), `Thiếu tệp ${f}`);
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
assert.equal(pkg.main, 'index.js');
assert.equal(app.expo.slug, 'plai-th01-notes');
const source = fs.readFileSync(path.join(root, 'App.js'), 'utf8');
for (const s of ['NotesListScreen', 'NoteDetailScreen', 'NoteFormScreen', 'loadNotes', 'saveNotes']) {
  assert.ok(source.includes(s), `Không thấy ${s}`);
}
console.log('CHECKPOINT: TH01 PROJECT STRUCTURE PASS');
console.log('Lưu ý: cần chạy npm install và kiểm thử trên Expo Go/thiết bị.');
