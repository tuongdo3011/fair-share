# Hướng dẫn sử dụng — "Ai nợ ai?"

Ứng dụng chia tiền nhóm & sổ chi tiêu chuyến đi. Toàn bộ dữ liệu lưu trong trình duyệt (`localStorage`), không cần đăng nhập, không cần backend.

## Mục lục

1. [Trang chủ — quản lý danh sách chuyến đi](#1-trang-chủ--quản-lý-danh-sách-chuyến-đi)
2. [Quản lý thành viên](#2-quản-lý-thành-viên)
3. [Thêm & sửa khoản chi](#3-thêm--sửa-khoản-chi)
4. [Bộ lọc khoản chi](#4-bộ-lọc-khoản-chi)
5. [Tab Quyết toán — ai nợ ai](#5-tab-quyết-toán--ai-nợ-ai)
6. [Tab Thống kê](#6-tab-thống-kê)
7. [Lưu trữ dữ liệu](#7-lưu-trữ-dữ-liệu)

---

## 1. Trang chủ — quản lý danh sách chuyến đi

Trang chủ hiển thị danh sách các chuyến đi đã tạo, mỗi thẻ (card) cho biết: tên chuyến đi, số thành viên, số khoản chi, và tổng số tiền đã chi.

- **Tạo chuyến đi mới**: bấm nút *"Tạo chuyến đi mới"*, nhập tên chuyến đi và tối thiểu 2 thành viên (có thể bấm *"Thêm thành viên"* để thêm nhiều hơn). Sau khi tạo, bạn được chuyển thẳng vào trang chi tiết chuyến đi.
- **Xem dữ liệu demo**: bấm nút *"Xem dữ liệu demo"* để nạp sẵn một chuyến đi mẫu ("Đà Lạt 4N3Đ") với 4 thành viên và 6 khoản chi đủ cả 3 kiểu chia — dùng để xem nhanh app hoạt động ra sao mà không cần tự nhập liệu. Bấm nhiều lần không tạo trùng, vì dữ liệu demo dùng ID cố định.
- **Xoá chuyến đi**: di chuột vào thẻ chuyến đi, bấm icon thùng rác. Có hộp thoại xác nhận vì hành động này không thể hoàn tác (mất toàn bộ khoản chi của chuyến đi).

## 2. Quản lý thành viên

Trong trang chi tiết chuyến đi, khối *"Thành viên"* cho phép:

- **Thêm thành viên**: gõ tên vào ô input rồi bấm *"Thêm"* (hoặc Enter).
- **Xoá thành viên**: bấm dấu `×` cạnh tên. Nếu thành viên đó **đã xuất hiện trong một khoản chi bất kỳ** (là người trả hoặc người được chia), nút xoá sẽ bị vô hiệu hoá — để tránh làm sai lệch dữ liệu quyết toán đã có. Muốn xoá, bạn cần xoá/sửa các khoản chi liên quan trước.
- **Đổi tên chuyến đi**: bấm vào tiêu đề chuyến đi, sửa rồi bấm ra ngoài (blur) để lưu.

## 3. Thêm & sửa khoản chi

Bấm *"Thêm khoản chi"* ở tab *Chi tiêu* để mở form. Các trường:

| Trường | Ý nghĩa |
|---|---|
| Tên khoản chi | Mô tả ngắn, bắt buộc |
| Số tiền (đ) | Tổng số tiền đã chi, phải > 0 |
| Ngày | Mặc định là hôm nay, lấy theo giờ địa phương của máy bạn |
| Người trả | Ai đã ứng tiền ra trả khoản này |
| Hạng mục | Ăn uống / Di chuyển / Lưu trú / Vé & vui chơi / Mua sắm / Khác — dùng cho tab Thống kê |
| Cách chia | Chia đều / Theo số tiền / Theo tỉ lệ % |
| Chia cho ai | Tick chọn những ai tham gia khoản chi này |

### 3 cách chia tiền

**a) Chia đều**

Số tiền được chia đều cho tất cả người được tick chọn. Vì tiền VND là số nguyên (không có phần lẻ dưới đồng), khi chia không hết, phần dư (tính theo đồng) sẽ được cộng thêm 1 đồng cho những người đầu tiên trong danh sách — đảm bảo tổng các phần chia luôn khớp chính xác 100% với số tiền gốc, không lệch một đồng nào.

> Ví dụ: chia đều 100.000đ cho 3 người → người thứ nhất nhận 33.334đ, hai người còn lại nhận 33.333đ mỗi người. Tổng = 100.000đ.

Khi chọn "Chia đều", form hiển thị luôn số tiền mỗi người sẽ gánh ngay bên cạnh tên (cập nhật theo thời gian thực khi bạn gõ số tiền hoặc tick/bỏ tick người tham gia).

**b) Chia theo số tiền cụ thể**

Bạn tự nhập số tiền chính xác mà mỗi người phải trả. App bắt buộc **tổng các phần phải bằng đúng số tiền chi** — nếu không khớp, form sẽ báo lỗi và không cho lưu. Dùng khi một số người ăn/dùng ít hơn người khác (ví dụ: một người không uống cà phê nên không phải trả phần đó).

**c) Chia theo tỉ lệ %**

Bạn nhập phần trăm cho mỗi người, tổng phải bằng 100%. App tự tính số tiền tương ứng (làm tròn đến đồng); nếu làm tròn gây lệch một vài đồng, phần chênh lệch đó được cộng/trừ vào người cuối cùng trong danh sách để tổng luôn khớp chính xác với số tiền gốc.

### Sửa & xoá khoản chi

Mỗi dòng trong danh sách khoản chi có 2 icon: bút chì (sửa — mở lại form với dữ liệu cũ, kể cả cách chia và số tiền/tỉ lệ đã nhập) và thùng rác (xoá — có xác nhận trước khi xoá).

## 4. Bộ lọc khoản chi

Phía trên danh sách khoản chi có 2 ô chọn:

- **Lọc theo thành viên**: chỉ hiện khoản chi mà người đó **là người trả HOẶC là người được chia** (tham gia khoản chi đó).
- **Lọc theo hạng mục**: chỉ hiện khoản chi thuộc hạng mục đã chọn.

Hai bộ lọc hoạt động đồng thời (kết hợp AND). Chọn lại "Tất cả..." để bỏ lọc.

## 5. Tab Quyết toán — ai nợ ai

Đây là phần "lõi" của ứng dụng, gồm 2 khối:

### Số dư từng người

Với mỗi thành viên, app tính:

```
số dư = tổng số tiền đã trả hộ nhóm − tổng số tiền phải trả theo phần chia của mình
```

- Số dư **dương (xanh)**: người đó đã ứng tiền nhiều hơn phần mình phải trả → sẽ được nhận lại tiền.
- Số dư **âm (đỏ)**: người đó chi ít hơn phần mình phải gánh → còn nợ nhóm.
- Số dư ≈ 0: đã cân bằng.

### Danh sách giao dịch (thuật toán settle-up)

Thay vì để N người tự đối chiếu chằng chịt với nhau, app dùng thuật toán **ghép nợ tối thiểu (greedy max-debtor/max-creditor)**:

1. Tách thành viên thành 2 nhóm: người **cần nhận tiền** (số dư dương) và người **cần trả tiền** (số dư âm).
2. Sắp xếp mỗi nhóm giảm dần theo số tiền.
3. Lặp lại: ghép người nợ nhiều nhất với người được nhận nhiều nhất, chuyển một khoản bằng `min(số nợ, số cần nhận)`, rồi cập nhật lại số dư của cả hai; ai về 0 thì loại khỏi danh sách.
4. Lặp đến khi không còn ai nợ ai.

Cách này không đảm bảo *về mặt lý thuyết* luôn là số giao dịch ít nhất tuyệt đối trong mọi trường hợp (bài toán tổng quát rất khó), nhưng trên thực tế cho kết quả rất gọn và là cách tiếp cận phổ biến trong các app chia tiền.

> Ví dụ: An đã trả hộ nhóm dư ra 200.000đ (mỗi Bình, Chi nợ An 100.000đ). Thay vì tự nghĩ ra 2 giao dịch, thuật toán tự động đưa ra: *"Bình chuyển An 100.000đ"* và *"Chi chuyển An 100.000đ"*.

Chênh lệch nhỏ hơn 1 đồng (do làm tròn) được bỏ qua, không tạo giao dịch thừa.

### Copy kết quả

Bấm *"Copy kết quả"* để sao chép toàn bộ danh sách giao dịch dưới dạng text đơn giản (`Bình chuyển An 100.000 đ`, mỗi dòng một giao dịch) — dán thẳng vào nhóm chat để thông báo cho cả nhóm.

Nếu mọi người đã cân bằng (không ai nợ ai), tab này hiển thị thông báo "Mọi người đã cân bằng!" thay vì danh sách trống.

## 6. Tab Thống kê

Biểu đồ tròn (donut chart) thể hiện tỉ trọng chi tiêu theo từng hạng mục trên tổng chi phí cả chuyến đi, kèm bảng chú giải bên cạnh (tên hạng mục, phần trăm, số tiền). Nếu chuyến đi chưa có khoản chi nào, tab hiển thị trạng thái rỗng thay vì biểu đồ.

## 7. Lưu trữ dữ liệu

Toàn bộ chuyến đi, thành viên, khoản chi được lưu trong `localStorage` của trình duyệt — nghĩa là:

- Dữ liệu **chỉ tồn tại trên trình duyệt/máy bạn đang dùng**, không đồng bộ giữa các thiết bị.
- Xoá cache trình duyệt hoặc dùng chế độ ẩn danh sẽ làm mất dữ liệu.
- Không cần kết nối mạng để sử dụng app (trừ lần tải trang đầu tiên).
