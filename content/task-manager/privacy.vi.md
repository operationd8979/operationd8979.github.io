---
title: Chính sách quyền riêng tư của Task Manager
updated: 2026-10-18
---

Chính sách này giải thích ứng dụng **Task Manager** (Android, mã gói `io.github.operationd8979.taskmanager`) xử lý dữ liệu như thế nào. Tóm tắt: công việc của bạn chỉ nằm trên điện thoại của bạn. Ứng dụng không có tài khoản, không gửi công việc đi đâu, và không dùng công cụ phân tích hay báo lỗi của bên thứ ba. Bản Android miễn phí hiển thị quảng cáo của Google AdMob; nếu bạn mua "Bỏ quảng cáo" qua Google Play, ứng dụng không gửi yêu cầu quảng cáo nào nữa.

## 1. Công việc và cài đặt bạn nhập

Tên công việc, ghi chú, giờ, quy tắc lặp, nhắc nhở và cài đặt được lưu **chỉ trên thiết bị**. Chúng không được gửi tới chúng tôi, tới Google hay bất kỳ ai, và không được sao lưu lên đám mây. Gỡ ứng dụng hoặc chọn *Cài đặt → Xóa toàn bộ dữ liệu* sẽ xóa chúng vĩnh viễn.

Ứng dụng giữ một nhật ký lỗi nhỏ trên thiết bị (chỉ mã lỗi và thời điểm, không có nội dung công việc) để chẩn đoán sự cố. Nhật ký này không bao giờ rời khỏi thiết bị.

## 2. Quảng cáo (Android, khi bạn chưa mua "Bỏ quảng cáo")

Quảng cáo do Google AdMob cung cấp qua Google Mobile Ads SDK. Theo [công bố của Google](https://developers.google.com/admob/android/privacy/play-data-disclosure), SDK này tự động thu thập và chia sẻ với Google, cho mục đích quảng cáo, phân tích và chống gian lận:

- **Mã định danh thiết bị**: mã quảng cáo Android (advertising ID) và app set ID;
- **Địa chỉ IP**, có thể dùng để ước tính vị trí gần đúng của thiết bị;
- **Tương tác với ứng dụng**: mở ứng dụng, chạm vào quảng cáo, xem video;
- **Thông tin chẩn đoán**: hiệu năng của ứng dụng và SDK, như thời gian khởi động.

Dữ liệu được mã hóa khi truyền (TLS). Tên và ghi chú công việc **không bao giờ** được gửi cho mạng quảng cáo. Google xử lý dữ liệu này theo chính sách của Google: [Cách Google sử dụng thông tin từ các trang web hoặc ứng dụng sử dụng dịch vụ của Google](https://policies.google.com/technologies/partner-sites).

**Sự đồng ý tại EU, EEA, Vương quốc Anh và Thụy Sĩ.** Ở các khu vực này, biểu mẫu đồng ý của Google hiện ra trước khi có bất kỳ yêu cầu quảng cáo nào. Bạn có thể đổi lựa chọn bất cứ lúc nào tại *Cài đặt → Quảng cáo → Tùy chọn quyền riêng tư*. Lựa chọn của bạn được lưu trên thiết bị theo chuẩn IAB TCF.

**Kiểm soát của bạn.** Bạn có thể đặt lại hoặc xóa mã quảng cáo trong cài đặt Android (Cài đặt → Google → Quảng cáo, hoặc Cài đặt → Quyền riêng tư → Quảng cáo, tùy máy). Mua "Bỏ quảng cáo" sẽ dừng mọi yêu cầu quảng cáo.

## 3. Mua "Bỏ quảng cáo"

Giao dịch được Google Play xử lý. Chúng tôi không nhận thông tin thẻ hay thanh toán của bạn; Google xử lý theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy). Để nhớ giao dịch khi không có mạng, ứng dụng lưu trên thiết bị trạng thái đã mua và bản ghi giao dịch do Google Play trả về (gồm mã giao dịch). Bản ghi này không được gửi cho chúng tôi và không được sao lưu lên đám mây.

## 4. Quyền ứng dụng sử dụng

- **Thông báo** và **báo thức chính xác**: để nhắc nhở đúng giờ. Chỉ xin khi bạn bật nhắc nhở.
- **Internet** và **trạng thái mạng**: để tải quảng cáo và kiểm tra giao dịch với Google Play.
- **Mã quảng cáo** (AD_ID và các quyền Privacy Sandbox của Android): do Google Mobile Ads SDK dùng như mô tả ở mục 2.

## 5. Trẻ em

Ứng dụng không hướng tới trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu của trẻ em.

## 6. Lưu giữ và xóa dữ liệu

Chúng tôi không có máy chủ và không lưu dữ liệu nào của bạn. Dữ liệu trên thiết bị bị xóa khi bạn gỡ ứng dụng hoặc dùng *Xóa toàn bộ dữ liệu* (trạng thái đã mua vẫn được giữ, vì nó thuộc tài khoản Google Play của bạn). Dữ liệu mà Google thu thập qua quảng cáo hoặc Google Play được lưu và xóa theo chính sách của Google.

## 7. Nền tảng

Hiện Task Manager chỉ có trên Android, phát hành qua Google Play. Chưa có bản iOS. Nếu sau này có bản iOS, chính sách này sẽ được cập nhật trước khi phát hành.

## 8. Thay đổi chính sách

Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày "Cập nhật lần cuối" ở trên.

## 9. Liên hệ

Câu hỏi hoặc yêu cầu về quyền riêng tư: Hoàng Dũng IT, email [hoangdung.proelsalo@gmail.com](mailto:hoangdung.proelsalo@gmail.com).
