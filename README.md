# Bling City

Web self-care bằng tiếng Anh cho phụ nữ tự tin, hiện đại. Bối cảnh là một thành phố ven sông lúc chạng vạng: mỗi toà nhà là một chủ đề, mỗi bài đọc xong thắp sáng một ô cửa sổ.

| Chủ đề | Nhóm bài | Số bài |
| --- | --- | --- |
| Mental care | Yourself, Friendship, Love, Work, Family | 40 |
| Skin care | Everyday skin, Skin worries | 10 |
| Body care | Fresh and soft, At home in your body | 10 |
| Physical care | Move, Eat, sleep, rest | 10 |
| Special days | Holidays, Little celebrations | 10 |

Mỗi bài có 4 đến 6 lời khuyên, một câu để tự nói với mình và một việc nhỏ để làm trong tối nay. Bài có thể lưu lại ở tab **Saved**. Dữ liệu chỉ nằm trong trình duyệt.

Bấm vào bong bóng trên đầu nhân vật để trò chuyện với Natalie, Vilect, Sherry, Cheryl hoặc chú mèo Meow, bằng tiếng Anh hoặc tiếng Việt. Lời thoại soạn sẵn trong `src/content/talk.js`, không có gì được gửi đi.

Nội dung là lời khuyên chung, không thay cho bác sĩ hay chuyên gia tâm lý.

## Mở web

Mở file `index.html`. Không cần cài gì và không cần mạng.

## Cấu trúc code

```
index.html      khung trang và danh sách script
assets/fonts    phông Baloo 2
styles          màu, nền chung, thành phố, các trang
src/core        danh sách bài, dữ liệu đã đọc và đã lưu
src/art         hình rời, nhân vật, thành phố, các khung cảnh, ánh sao
src/content     nội dung, mỗi file một chủ đề
src/app         trang chủ, trang bài đọc, khung trò chuyện, điều hướng
```

### Khung cảnh

Mỗi mục trong tab mở một khung cảnh riêng: góc học bài, hòa nhạc bên biển, căn bếp, công viên mùa đông... Bảng `PLACE_OF_TAB` trong `src/art/places.js` quyết định tab nào ở đâu, màu trời nằm ở `styles/theme.css`.

Mỗi bài viết có một hình riêng trong `src/art/stories-*.js`, gọi bằng `story(id, bầu trời, phông nền, nhân vật và đồ vật)`. Nhân vật dựng từ `src/art/cast.js` (đứng, ngồi, nằm, sau bàn), đồ vật và căn phòng từ `src/art/props.js`, đồ dùng ngày lễ từ `src/art/gatherings.js`. Thêm bài mới thì thêm một `story` cùng `id`.

### Thêm hoặc sửa bài

- Thêm một mục vào `defineGuides(...)` trong `src/content`. Các trường được mô tả ở `src/core/registry.js`.
- Không đổi `id` của bài đã có, vì ô cửa sổ và bài đã lưu được nhớ theo `id`.
- Mỗi lần cập nhật, tăng số `?v=` ở mọi link trong `index.html` để trình duyệt tải file mới.

## Giấy phép

Phông Baloo 2 có giấy phép SIL Open Font License, xem `assets/fonts/baloo-2-LICENSE.txt`.
