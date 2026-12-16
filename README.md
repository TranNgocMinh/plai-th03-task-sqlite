# PLAI — TH01: Ứng dụng ghi chú đa màn hình (React Native + JavaScript)

Repository mẫu do giảng viên xây dựng để kiểm thử bộ đánh giá tự động GitHub của PLAI. Nội dung đúng nhiệm vụ **TH01** trong mô đun *Lập trình trên các thiết bị di động*.

## 1. Chức năng

- **Màn hình 1 — Danh sách** (`NotesListScreen.js`): hiển thị ghi chú, xem trước nội dung, tìm kiếm, tạo mới.
- **Màn hình 2 — Chi tiết** (`NoteDetailScreen.js`): mở ghi chú đã chọn, xem toàn bộ nội dung, chỉnh sửa và xóa (có xác nhận).
- **Màn hình 3 — Biểu mẫu** (`NoteFormScreen.js`): nhập tiêu đề/nội dung, kiểm tra dữ liệu rỗng, lưu mới hoặc cập nhật.
- **Component tái sử dụng:** `NoteCard`, `AppButton`, `ScreenHeader`.
- **Lưu cục bộ:** `@react-native-async-storage/async-storage`; mở lại ứng dụng dữ liệu vẫn còn. Không cần backend/API.
- **Điều hướng:** quản lý ba trạng thái màn hình trong `App.js` (state-based navigation), không cài thêm thư viện điều hướng.

## 2. Công nghệ

- React Native + Expo SDK 57; toàn bộ mã ứng dụng dùng **JavaScript (.js)**, không dùng TypeScript.
- React Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`).
- Expo Go trên Android/iOS hoặc Android Emulator.
- Node.js **22.13 trở lên** và npm.

## 3. Cài đặt và chạy

```bash
npm install
npm run check
npx expo start
```

Mở **Expo Go** trên điện thoại, quét mã QR của Expo CLI (máy tính và điện thoại nên cùng mạng Wi-Fi). Hoặc nhấn `a` để mở Android Emulator nếu đã cấu hình.

> Dự án đã có `package.json`, `index.js` và `app.json`, không cần chạy lại `create-expo-app`. Nếu Expo cảnh báo phiên bản thư viện không khớp SDK, chạy `npx expo install --check` trước khi điều chỉnh, không tự nâng cấp bừa.

## 4. Cấu trúc thư mục

```text
plai-th01-notes/
├── App.js                           # Quản lý state, điều hướng, thao tác CRUD
├── index.js                         # Điểm khởi động Expo
├── app.json                         # Cấu hình Expo
├── package.json                     # Các dependency phù hợp Expo SDK 57
├── src/
│   ├── components/
│   │   ├── AppButton.js             # Nút tái sử dụng
│   │   ├── NoteCard.js              # Thẻ hiển thị ghi chú
│   │   └── ScreenHeader.js          # Tiêu đề màn hình
│   ├── screens/
│   │   ├── NotesListScreen.js       # Danh sách và tìm kiếm
│   │   ├── NoteDetailScreen.js      # Chi tiết
│   │   └── NoteFormScreen.js        # Thêm/sửa ghi chú
│   ├── storage/
│   │   └── notesStorage.js          # AsyncStorage
│   └── theme.js                     # Màu sắc, bo góc
└── scripts/
    └── check-project.cjs           # Kiểm tra tệp và cấu hình
```

## 5. Đối chiếu trực tiếp yêu cầu TH01 của PLAI

| Yêu cầu PLAI | Minh chứng trong mã |
|---|---|
| Tối thiểu ba màn hình | `src/screens/NotesListScreen.js`, `NoteDetailScreen.js`, `NoteFormScreen.js` và điều hướng ở `App.js` |
| Nhập và hiển thị danh sách ghi chú | `NoteFormScreen.js` nhận input, `App.js` xử lý lưu, `NotesListScreen.js` hiển thị `FlatList` |
| Chọn một ghi chú để xem chi tiết | `NoteCard.js` gọi `onOpen`, `App.js` chuyển route `detail`, `NoteDetailScreen.js` hiển thị |
| Component tái sử dụng và bố cục phù hợp | `NoteCard`, `AppButton`, `ScreenHeader`, `SafeAreaView`, `ScrollView`, `FlatList` |
| GitHub + README hướng dẫn chạy | `README.md` này và repository công khai |
| Ảnh/video minh chứng (nếu có) | Chưa đính kèm; giảng viên bổ sung sau khi chạy trên thiết bị |

## 6. Bảng kiểm thử thủ công (cần thực hiện trên Expo Go)

| STT | Thao tác | Kết quả mong đợi | Trạng thái thực tế |
|---|---|---|---|
| 1 | Mở app lần đầu | Hiện màn hình danh sách trống, không báo lỗi | Chưa chạy trên thiết bị |
| 2 | Nhấn “Tạo ghi chú” | Mở màn hình biểu mẫu | Chưa chạy trên thiết bị |
| 3 | Không nhập dữ liệu | Nút lưu bị vô hiệu | Chưa chạy trên thiết bị |
| 4 | Nhập tiêu đề và nội dung; lưu | Mở màn hình chi tiết ghi chú | Chưa chạy trên thiết bị |
| 5 | Nhấn quay lại | Ghi chú xuất hiện trong danh sách | Chưa chạy trên thiết bị |
| 6 | Chọn một ghi chú | Hiển thị đúng tiêu đề và nội dung | Chưa chạy trên thiết bị |
| 7 | Chỉnh sửa ghi chú và lưu | Chi tiết cập nhật đúng; không tạo ghi chú trùng | Chưa chạy trên thiết bị |
| 8 | Tìm kiếm ghi chú | Lọc đúng các ghi chú theo từ khóa | Chưa chạy trên thiết bị |
| 9 | Đóng hoàn toàn và mở lại app | Dữ liệu ghi chú vẫn còn | Chưa chạy trên thiết bị |
| 10 | Xóa một ghi chú, xác nhận | Ghi chú biến mất khỏi danh sách | Chưa chạy trên thiết bị |

**Phân biệt minh chứng:** Bộ tệp đã được kiểm tra cấu trúc và tham chiếu mô đun; cần `npm install`, chạy Expo và kiểm thử trên thiết bị để khẳng định phần chạy thực tế. Không ghi PASS cho các bước chưa chạy.

## 7. Đưa lên GitHub cá nhân

Repository mục tiêu: https://github.com/TranNgocMinh/plai-th01-notes

1. Trên Windows, giải nén ZIP và lấy **toàn bộ các tệp bên trong** thư mục `plai-th01-notes`.
2. Clone repository đã tạo bằng `git clone https://github.com/TranNgocMinh/plai-th01-notes.git`.
3. Sao chép toàn bộ tệp ở bước 1 vào thư mục đã clone, thay `README.md` hiện có. **Không xóa thư mục `.git`**.
4. Chạy `npm install`, `npm run check`, `npx expo start` và nghiệm thu trên thiết bị.
5. Khi đạt, trong thư mục repository chạy:

```bash
git add .
git commit -m "Complete TH01 React Native notes app (JavaScript)"
git push origin main
```

**Không** đưa `node_modules`, `.env`, khóa API hoặc thông tin riêng tư lên GitHub.

## 8. Giới hạn

- Bản TH01 độc lập, không có backend, tài khoản hay gọi AI; không tác động PLAI trên VPS.
- Dữ liệu AsyncStorage chỉ lưu tại thiết bị cài ứng dụng, không đồng bộ giữa các thiết bị.
- Đánh giá tự động của PLAI chỉ tham khảo; giáo viên vẫn cần chạy thử app và quyết định điểm cuối.
