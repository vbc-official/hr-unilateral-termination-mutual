---
name: hr-unilateral-termination-mutual
description: >-
  Kích hoạt khi: Khi doanh nghiệp muốn đơn phương chấm dứt HĐLĐ với nhân sự thường xuyên không hoàn thành công việc, ốm đau dài ngày hoặc do thay đổi cơ cấu. Hướng dẫn thực hiện chấm dứt HĐLĐ đơn phương đúng căn cứ và thời hạn báo trước theo Bộ luật Lao động 2019, hoặc soạn thảo Thỏa thuận chấm dứt HĐLĐ (Mutual Termination) an toàn, triệt tiêu rủi ro kiện tụng. Đầu ra: Thông báo đơn phương chấm dứt HĐLĐ (hoặc Thỏa thuận chấm dứt HĐLĐ song phương).
---

# Chấm dứt HĐLĐ đơn phương và Thỏa thuận thanh lý hợp đồng

> **Nhóm chuyên môn:** Nhân sự, Lao động, Lương & BHXH 2026 | **Repository:** `vbc-official/hr-unilateral-termination-mutual`

## 1. Khi nào kích hoạt
- Khi doanh nghiệp muốn đơn phương chấm dứt HĐLĐ với nhân sự thường xuyên không hoàn thành công việc, ốm đau dài ngày hoặc do thay đổi cơ cấu.
- Khi người lao động nộp đơn xin nghỉ việc (kiểm tra thời hạn báo trước của NLĐ).
- Khi doanh nghiệp và NLĐ đàm phán chấm dứt HĐLĐ theo thỏa thuận (Mutual Termination Agreement) để đảm bảo an toàn pháp lý.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Bộ luật Lao động 2019 (Điều 34 khoản 3 về thỏa thuận chấm dứt; Điều 35 quyền đơn phương của NLĐ; Điều 36 quyền đơn phương của NSDLĐ; Điều 37 các trường hợp NSDLĐ không được đơn phương).
- Bộ luật Lao động 2019 (Điều 42, 43, 44 về nghĩa vụ khi thay đổi cơ cấu, công nghệ hoặc vì lý do kinh tế).
- Bộ luật Lao động 2019 (Điều 48 về trách nhiệm thanh toán khi chấm dứt HĐLĐ trong 14 ngày làm việc).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại HĐLĐ hiện tại và lý do chấm dứt** | HĐLĐ không xác định thời hạn, xác định thời hạn hay dưới 12 tháng; lý do đơn phương hoặc thỏa thuận. |
| **Hồ sơ chứng minh căn cứ (nếu NSDLĐ đơn phương)** | Quy chế đánh giá mức độ hoàn thành công việc và kết quả đánh giá không đạt; hoặc xác nhận nghỉ ốm quá 12/6 tháng. |
| **Thời điểm dự kiến chấm dứt** | Kiểm tra mốc 45 ngày, 30 ngày hoặc 03 ngày làm việc báo trước. |
| **Các khoản thanh toán và hỗ trợ** | Lương còn lại, phép năm chưa nghỉ, trợ cấp thôi việc/mất việc (nếu có), khoản hỗ trợ thỏa thuận thêm (Ex-gratia). |

## 4. Quy trình thực hiện từng bước
### Bước 1: Kiểm tra điều kiện cấm đơn phương và lựa chọn phương án
  - Xác minh NLĐ không thuộc trường hợp cấm NSDLĐ đơn phương (đang ốm đau điều trị chưa quá ngưỡng, đang nghỉ phép/nghỉ việc riêng được đồng ý, lao động nữ mang thai/nghỉ thai sản/nuôi con dưới 12 tháng tuổi).
  - Đánh giá chứng cứ: Nếu không đủ chứng cứ vững chắc cho Điều 36 (ví dụ thiếu Quy chế đánh giá KPI đã tham khảo ý kiến đại diện NLĐ), ưu tiên chuyển sang phương án Thỏa thuận chấm dứt HĐLĐ (Điều 34.3).

### Bước 2: Tuân thủ thời hạn báo trước (nếu đơn phương)
  - Báo trước ít nhất 45 ngày (HĐLĐ không xác định thời hạn), 30 ngày (HĐLĐ xác định thời hạn từ 12-36 tháng), 03 ngày làm việc (HĐLĐ dưới 12 tháng hoặc ốm đau kéo dài).
  - Gửi Thông báo chấm dứt HĐLĐ bằng văn bản có xác nhận đã nhận của NLĐ.

### Bước 3: Soạn thảo Thỏa thuận chấm dứt HĐLĐ (nếu chọn phương án thỏa thuận)
  - Ghi rõ ngày chấm dứt, tổng số tiền thanh toán (tách rõ phần bắt buộc theo luật và phần hỗ trợ thêm nếu có), nghĩa vụ bàn giao công việc và tài sản.
  - Bổ sung điều khoản cam kết bảo mật thông tin, không khiếu kiện/tranh chấp về sau (Release & Waiver) và miễn trừ trách nhiệm thuế TNCN nếu có phát sinh.

### Bước 4: Ban hành Quyết định chấm dứt HĐLĐ và chốt nghĩa vụ tài chính
  - Ban hành Quyết định chấm dứt HĐLĐ (ghi rõ căn cứ Điều 34.3 hoặc Điều 36 BLLĐ 2019).
  - Thanh toán đầy đủ mọi khoản tiền liên quan trong thời hạn 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ (tối đa 30 ngày trong trường hợp đặc biệt theo Điều 48).

### Bước 5: Hoàn tất thủ tục BHXH và trả giấy tờ cho NLĐ
  - Thực hiện báo giảm BHXH và hoàn tất thủ tục xác nhận thời gian đóng BHXH (chốt sổ).
  - Trả lại bản chính giấy tờ (nếu có giữ) và cấp các giấy tờ xác nhận quá trình làm việc, chứng từ khấu trừ thuế TNCN theo yêu cầu.

## 5. Công thức & Quy tắc kiểm soát
- Thời hạn báo trước chuẩn: 45 ngày (HĐLĐ không xác định thời hạn); 30 ngày (HĐLĐ 12-36 tháng); 03 ngày làm việc (HĐLĐ < 12 tháng hoặc NLĐ ốm đau hết hạn luật định).
- Thời hạn thanh toán cuối cùng: Trong vòng 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ (trừ trường hợp đặc biệt không quá 30 ngày).
- Hậu quả đơn phương chấm dứt trái luật (Điều 41): Phải nhận NLĐ trở lại làm việc, trả đủ tiền lương, BHXH trong những ngày không được làm việc + bồi thường ít nhất 02 tháng lương (+ 02 tháng nữa nếu NLĐ không muốn quay lại và NSDLĐ đồng ý).

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Đơn phương chấm dứt với lý do 'không hoàn thành công việc' nhưng doanh nghiệp chưa từng ban hành Quy chế đánh giá mức độ hoàn thành công việc hợp lệ.
- [!] Nhầm lẫn ngày dương lịch với ngày làm việc khi tính hạn báo trước 03 ngày làm việc hoặc hạn thanh toán 14 ngày làm việc.
- [!] Ép NLĐ ký đơn xin nghỉ việc hoặc thỏa thuận thanh lý trong tình trạng không tự nguyện có ghi âm/chứng cứ gây vô hiệu.

### Checklist đầu ra bắt buộc
- [ ] Thông báo đơn phương chấm dứt HĐLĐ (hoặc Thỏa thuận chấm dứt HĐLĐ song phương).
- [ ] Quyết định chấm dứt HĐLĐ đúng căn cứ pháp lý.
- [ ] Bảng quyết toán lương, phép năm và trợ cấp nghỉ việc hoàn tất trong 14 ngày làm việc.
- [ ] Hồ sơ báo giảm BHXH, xác nhận thời gian đóng BHXH và chứng từ khấu trừ thuế TNCN.
