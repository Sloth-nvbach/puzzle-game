# Game Xếp Hình 3×4

Một trò chơi xếp hình số chạy trực tiếp trên trình duyệt, được xây dựng cho bài kiểm tra định kỳ Module 1. Người chơi di chuyển ô đen để đưa các ô số từ `1` đến `11` về đúng thứ tự.

## Tính năng

- Bàn cờ 3 hàng × 4 cột gồm 11 ô số và 1 ô đen.
- Trộn bàn cờ bằng đúng **100 lần di chuyển hợp lệ** khi bắt đầu lượt chơi.
- Đồng hồ bắt đầu từ `00:00` và dừng khi người chơi chiến thắng.
- Điều khiển bằng phím `W`, `A`, `S`, `D` hoặc các phím mũi tên.
- Không cho phép ô đen di chuyển vượt ngoài bàn cờ.
- Đếm số bước di chuyển trong từng lượt chơi.
- Hiển thị thông báo **YOU WIN!** và nút **Chơi lại** sau khi hoàn thành.
- Bảng lịch sử lưu số thứ tự, số bước đi và thời gian của các lượt thắng trong phiên hiện tại.
- Giao diện responsive, sử dụng Tailwind CSS CDN và các cặp màu được yêu cầu trong đề bài.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần (ES6+)
- [Tailwind CSS CDN](https://tailwindcss.com/docs/installation/play-cdn)

## Cấu trúc thư mục

```text
.
├── index.html    # Cấu trúc giao diện
├── style.css     # CSS bổ sung và responsive layout
├── script.js     # Logic game, timer và lịch sử lượt chơi
└── README.md
```

## Cách chạy

1. Tải hoặc sao chép toàn bộ thư mục dự án.
2. Mở file `index.html` bằng trình duyệt hiện đại như Chrome, Edge hoặc Firefox.
3. Nhấn **Bắt đầu** để trộn bàn cờ và bắt đầu tính giờ.

> Dự án không cần cài đặt package hay chạy máy chủ. Tailwind CSS được tải qua CDN, vì vậy cần có kết nối Internet để hiển thị đầy đủ các utility class của Tailwind.

## Cách chơi

Mục tiêu là đưa bàn cờ về thứ tự sau:

```text
 1   2   3   4
 5   6   7   8
 9  10  11  ■
```

| Phím | Di chuyển ô đen |
| :--- | :--- |
| `W` hoặc `↑` | Lên |
| `A` hoặc `←` | Sang trái |
| `S` hoặc `↓` | Xuống |
| `D` hoặc `→` | Sang phải |

Chỉ các hướng nằm trong phạm vi bàn cờ mới được thực hiện và được tính là một bước đi.

## Trạng thái lượt chơi

```text
Bắt đầu
  ↓
Trộn 100 lần + Timer chạy
  ↓
Di chuyển các ô
  ↓
YOU WIN! → Dừng timer → Lưu lịch sử → Chơi lại
```

## Màu sắc Tailwind

Các ô số dùng đúng các cặp màu trong đề: `green`, `red`, `blue`, `purple`, `pink`, `yellow`, `indigo`, `gray`, `emerald`, `amber` và `lime` ở mức `100/500`. Ô trống được hiển thị bằng màu đen.

## Ghi chú

Lịch sử lượt chơi được lưu trong bộ nhớ của trang, nên sẽ được làm mới khi người dùng tải lại trình duyệt.
