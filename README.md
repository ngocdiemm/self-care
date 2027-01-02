# Bling City

Web self-care cho phụ nữ tự tin, hiện đại, bằng tiếng Anh, tiếng Việt và tiếng Trung giản thể. Bối cảnh là một thành phố ven sông lúc chạng vạng: mỗi toà nhà là một chủ đề, mỗi bài đọc xong thắp sáng một ô cửa sổ.

| Chủ đề | Nhóm bài | Số bài |
| --- | --- | --- |
| Mental care | Yourself, Friendship, Love, Work (gồm cả học tập), Family | 47 |
| Money | Money | 4 |
| Skin care | Everyday skin, Skin worries | 10 |
| Body care | Fresh and soft, At home in your body, Fashion | 19 |
| Physical care | Move, Full body, Eat, sleep, rest, Ways of eating | 38 |
| Special days | Holidays, Little celebrations, Trips (Guangzhou, Japan) | 21 |

Mỗi bài có 3 đến 6 bước làm theo thứ tự (`tips`: [làm gì, làm thế nào], bắt đầu bằng động từ, mỗi bước một hai câu ngắn), một câu để tự nói với mình và một việc nhỏ để làm trong tối nay. Bài có thể lưu lại ở tab **Saved**. Ô cửa đã sáng và bài đã lưu chỉ nằm trong trình duyệt.

Cuối mỗi trang có footer (`src/app/footer.js`): lời chào của Natalie, lời mời khách tham quan và một lưu ý. Tulip vẽ ở `src/art/shapes/tulips.js`: mọc trong cỏ, cắm bình hoặc thành bó.

Nhóm nào có hơn 10 bài thì chia trang, mỗi trang 2 hàng 5 cột trên màn hình rộng (`PAGE_SIZE` trong `src/app/home/cards.js`).

Bấm vào bong bóng trên đầu nhân vật để trò chuyện với Natalie, Vilect, Sherry, Cheryl hoặc chú mèo Meow. Mỗi nhân vật có lời thoại riêng ở từng nhóm bài, ở tab Saved và ở trang nhật ký; khi mở một bài thì họ nói về chính bài đó. Lời thoại soạn sẵn trong `src/content/talk`, không có gì được gửi đi.

## Nhật ký và đăng nhập

Trang `#journal` để viết nhật ký. Không đăng nhập thì các trang nằm trong trình duyệt. Đăng nhập thì các trang nằm trong Firebase, chỉ người viết mở được, và có thể chuyển các trang cũ vào tài khoản. Cách giữ và xoá dữ liệu ghi ở `privacy.html`.

### Bật đăng nhập

1. Vào https://console.firebase.google.com, tạo project (không cần Google Analytics).
2. **Authentication > Sign-in method**: bật **Google**.
3. **Authentication > Settings > Authorized domains**: thêm `ngocdiemm.github.io`.
4. **Firestore Database**: tạo database ở production mode. Mở tab **Rules**, dán toàn bộ `firebase/firestore.rules` rồi bấm **Publish**. Bước này bắt buộc, nó giữ nhật ký riêng tư.
5. **Project settings > Your apps > Web**: thêm app, chép `apiKey`, `authDomain`, `projectId`, `appId` vào `src/config/account.js`.
6. Tăng số `?v=` trong `index.html`.

Thêm Facebook: tạo app ở https://developers.facebook.com, thêm Facebook Login. Dán App ID và App Secret vào **Firebase > Sign-in method > Facebook** (không để App Secret trong code), rồi chép địa chỉ OAuth redirect mà Firebase đưa ra sang phần Facebook Login. Privacy Policy URL là `https://ngocdiemm.github.io/self-care/privacy.html`, hướng dẫn xoá dữ liệu là `https://ngocdiemm.github.io/self-care/privacy.html#delete`. Chuyển app sang Live, rồi thêm `'facebook'` vào `providers` trong `src/config/account.js`.

## Ba ngôn ngữ

- Nút lá cờ ở góc trên bên phải đổi ngôn ngữ cho toàn bộ web, kể cả chữ trong hình và lời thoại.
- Bôi đen một từ bất kỳ thì hiện bảng dịch sang hai ngôn ngữ còn lại, kèm cả câu chứa từ đó. Từ điển nằm sẵn trong web, không gọi dịch vụ bên ngoài.

Nội dung là lời khuyên chung, không thay cho bác sĩ hay chuyên gia tâm lý.

## Mở web

Mở file `index.html`. Không cần cài gì và không cần mạng.

## Đưa lên mạng

GitHub Pages lấy thẳng từ nhánh `main`: mỗi lần push lên `main`, https://ngocdiemm.github.io/self-care/ tự cập nhật sau khoảng một phút.

## Cấu trúc code

```
index.html                khung trang, danh sách script theo thứ tự nạp
assets/fonts              phông Baloo 2
styles/                   base, city, pages, talk, language, dictionary, journal
src/core                  ngôn ngữ, danh sách bài, từ điển, dữ liệu đã lưu
src/content
  districts.js            sáu chủ đề và các nhóm bài
  guides/<chủ đề>/<nhóm>  en.js, vi.js, zh.js: bài đọc
  talk                    nhân vật, tâm trạng, lời thoại chung
  talk/chats              lời thoại theo từng nhóm bài: defineChats(<id nhóm>, {<nhân vật>: ...})
  words                   chữ trên nút bấm và chữ trong hình
  dictionary              từ điển, chia theo chữ cái
src/art
  shapes, characters, props   nét vẽ cơ bản, nhân vật, đồ vật
  city, scenes                thành phố, các khung cảnh (depth.js: phối cảnh, crowd.js: người ở phía sau,
                                rooms.js: các phòng, outdoors.js: công viên, phố, biển)
  characters/exercises.js     tư thế của từng bài tập, athlete.js vẽ người tập theo đó
  stories/<chủ đề>            hình riêng của từng bài
src/app                   home, guide, talk, language, dictionary, account, journal, main.js
src/config/account.js     cấu hình đăng nhập
firebase/firestore.rules  ai được đọc nhật ký
```

### Khung cảnh

Mỗi mục trong tab mở một khung cảnh riêng. Bảng `PLACE_OF_TAB` trong `src/art/scenes/places.js` quyết định tab nào ở đâu, màu trời nằm ở `styles/base/skies.css`.

Mỗi bài có một hình riêng trong `src/art/stories`, gọi bằng `story(id, bầu trời, phông nền, nhân vật và đồ vật)`. Chữ trong hình viết bằng tiếng Anh, bản dịch nằm ở `src/content/words/scenes.js`.

### Bài tập toàn thân

Nhóm `full-body` chia thành sáu bước theo thứ tự một buổi tập (`parts` trong `districts.js`): khởi động, đùi và chân, mông, tay và lưng, bụng, thả lỏng. Mỗi bước là một thư mục trong `guides/physical/full-body`, tên bước là tham số cuối của `defineGuides`.

### Thêm hoặc sửa bài

1. Thêm bài vào `en.js` của nhóm, rồi thêm bản dịch cùng `id` vào `vi.js` và `zh.js`. Giữ số câu trong mỗi đoạn giống nhau ở ba bản, để bảng dịch tìm đúng câu.
2. Thêm một `story` cùng `id` trong `src/art/stories`.
3. Thêm từ mới vào `src/content/dictionary` theo dạng `[tiếng Anh, tiếng Việt, tiếng Trung (pinyin)]`.
4. Tăng số `?v=` ở mọi link trong `index.html` để trình duyệt tải file mới.

Thêm một nhóm bài mới thì thêm cả `defineChats` cho nhóm đó, đủ năm nhân vật. Trong Trips, mỗi nơi đến (`guangzhou`, `japan`) có lời thoại và khung cảnh riêng.

Không đổi `id` của bài đã có, vì ô cửa sổ và bài đã lưu được nhớ theo `id`.

## Giấy phép

Phông Baloo 2 có giấy phép SIL Open Font License, xem `assets/fonts/baloo-2-LICENSE.txt`.
