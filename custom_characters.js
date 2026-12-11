/* ============================================================================
 * FILE THÊM NHÂN VẬT TÙY CHỈNH — Lặng Lẽ Tu Luyện Chờ Cơ Duyên (v10.48)
 * ============================================================================
 * CÁCH THÊM NHÂN VẬT MỚI:
 * 1. Bỏ ảnh nhân vật (.png, .jpg, .webp...) vào thư mục: assets/custom/
 *    (Ví dụ: assets/custom/bach_vo_han.png)
 * 2. Bỏ dấu comment (/* và */) ở mẫu bên dưới hoặc copy thêm khối { ... } mới.
 * 3. Lưu file này lại rồi bấm F5 tải lại trang index.html.
 *
 * Nhân vật mới sẽ tự động xuất hiện trong:
 * - Bể Thỉnh nhân tài (Gacha)
 * - Bộ sưu tập thẻ
 * - Hồ sơ đệ tử & Bản đồ sơn môn
 * ============================================================================ */

window.CUSTOM_CHARACTERS = [
  /* --- MẪU (Bỏ comment để dùng thử hoặc sửa theo ý bạn) ---
  {
    id: 'custom_1',                  // Mã riêng, không trùng nhau (custom_1, custom_2...)
    name: 'Bạch Vô Hạn',             // Tên nhân vật
    role: 'Kiếm tu ẩn thế',          // Vai trò / nghề (có thể ghi Đan sư, Phù sư, Luyện khí sư... để sinh linh thạch)
    realm: 'Nguyên Anh sơ kỳ',       // Cảnh giới
    gender: 'Nam',                   // 'Nam' hoặc 'Nữ'
    age: 26,                         // Tuổi
    rarity: 6,                       // Độ hiếm: 3, 4, 5 hoặc 6 sao (bỏ trống sẽ tự tính theo cảnh giới)
    trait: 'Lạnh lùng, tuyệt thế kiếm tâm',
    bio: 'Một kiếm tu bí ẩn mang theo thanh cổ kiếm, ít khi lộ diện.',
    portrait: 'assets/custom/bach_vo_han.png' // Đường dẫn ảnh trong thư mục assets/custom/
  }
  */
];
