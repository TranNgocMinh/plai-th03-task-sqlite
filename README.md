# PLAI / TH03 — React Native SQLite Task Manager

**Bài mẫu của giảng viên dùng kiểm tra tĩnh G.9.5; không phải dữ liệu nghiên cứu sinh viên.**

## Yêu cầu và minh chứng

| Nội dung | Vị trí mã nguồn |
|---|---|
| SQLite, INSERT, UPDATE, DELETE | `src/db/tasksDb.js` — `openDatabaseAsync`, `runAsync` và câu lệnh SQL có bind tham số |
| Hiển thị & tìm kiếm | `App.js` — `FlatList`, `TextInput`, `.filter`, `.includes` |
| Dữ liệu giữ sau khi mở lại ứng dụng | `src/db/tasksDb.js` — `CREATE TABLE`, `SELECT`; `App.js` — `useEffect` lúc khởi động |
| Tình huống biên | `App.js` — `.trim`, giới hạn 120 ký tự, `Alert.alert`, `ListEmptyComponent`, `catch` |
| README và kiểm thử | Tệp này |

Không dùng AsyncStorage, không dùng server, không gọi API mạng. Dữ liệu lưu trên **thiết bị** bằng `expo-sqlite`.

## Cài đặt và chạy

Yêu cầu Node.js 22.13+ và **Expo Go trên Android/iOS** (hoặc thiết bị giả lập).

```bash
npm install
npm run check
npx expo install --check
npx expo start
```

Dự án dùng Expo SDK 58 và `expo-sqlite`. Khi SDK đề xuất chỉnh phiên bản,
dùng `npx expo install --fix` rồi kiểm tra lại trước khi commit.

**Lưu ý:** Để kiểm thử lưu dữ liệu SQLite bền vững, chạy trên Android/iOS.
Không coi kết quả giao diện web/Expo Snack là bằng chứng đầy đủ cho SQLite trên thiết bị.

## Kiểm thử CRUD trên thiết bị (chưa được chạy xác nhận trong bản nguồn)

1. Cài lần đầu → danh sách rỗng, không bị lỗi.
2. Thêm `Chuẩn bị bài React Native` → danh sách có bản ghi (INSERT).
3. Chọn **Sửa**, đổi tên → dữ liệu cập nhật (UPDATE).
4. Chọn vòng tròn để đánh dấu hoàn tất → trạng thái thay đổi (UPDATE).
5. Tìm theo một phần tên → danh sách lọc đúng; tìm từ không có → hiển thị trống.
6. Nhập chỉ khoảng trắng → từ chối, thông báo hợp lệ.
7. Nhập tên trên 120 ký tự → từ chối, thông báo hợp lệ.
8. Chọn **Xóa** → hộp xác nhận → xóa bản ghi (DELETE).
9. Tạo lại vài bản ghi, **thoát hoàn toàn rồi mở lại ứng dụng** → dữ liệu vẫn còn (persist).
10. Bật chế độ máy bay, lặp lại CRUD → vẫn chạy vì SQLite cục bộ.
11. `npm run check` → chỉ xác nhận cấu trúc file, không chứng minh CRUD chạy đúng.

## Giới hạn

- `getAllAsync`, `runAsync` là dấu hiệu mã nguồn; tính đúng chỉ xác nhận bằng chạy thực tế.
- Cơ sở dữ liệu chỉ lưu trên thiết bị đã thử, không đồng bộ với PLAI hoặc GitHub.
- Giáo viên quyết định điểm theo rubric TH03; phiếu G.9.5 không tạo điểm số.

## Tài liệu tham khảo

- Expo SQLite: https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/
- Expo: https://docs.expo.dev/
