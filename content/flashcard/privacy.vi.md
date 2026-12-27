---
title: Chính sách quyền riêng tư của FlashCard
updated: 2026-12-27
---

Chính sách này giải thích ứng dụng **FlashCard** (Android, mã gói `com.flashcard`) xử lý dữ liệu như thế nào. Tóm tắt: thẻ của bạn chỉ đi giữa điện thoại và Google Drive của chính bạn. Chúng tôi không có máy chủ và không nhận dữ liệu nào của bạn. Ứng dụng không có quảng cáo, không phân tích người dùng và không báo lỗi về bên thứ ba.

## 1. Dữ liệu tài khoản Google mà ứng dụng dùng

- **Mã tài khoản và địa chỉ email**: để hiện tài khoản đang đăng nhập và để thẻ của từng tài khoản nằm riêng trên điện thoại.
- **Tệp thẻ ghi nhớ trong Google Drive**, qua quyền `drive.file`: chỉ những tệp được tạo hoặc được mở bằng dự án Google của FlashCard. Ứng dụng không thấy được tệp nào khác trong Drive của bạn.

Ứng dụng đọc thẻ trong các tệp Google Sheets đó và chỉ ghi lại tiến độ học: cấp độ, số lần ôn và thời điểm ôn gần nhất của mỗi thẻ. Ứng dụng không bao giờ tạo hay xóa tệp.

## 2. Dữ liệu được lưu ở đâu

Thẻ và tiến độ được lưu trên điện thoại để học khi không có mạng, và được vùng cách ly ứng dụng của Android bảo vệ. Mã đăng nhập nằm trong kho bảo mật của Android. Dữ liệu đi thẳng giữa điện thoại và Google qua kết nối mã hóa.

Nếu bạn nhập mã truy cập để nhận bản cập nhật, ứng dụng chỉ lưu mã đó trên điện thoại, được mã hóa bằng khóa do Android giữ, và không đưa vào bản sao lưu.

## 3. Chia sẻ

Chúng tôi không thu thập, bán hay chia sẻ dữ liệu của bạn, và không dùng dữ liệu đó cho quảng cáo hay để huấn luyện mô hình AI. Việc FlashCard sử dụng thông tin nhận từ API của Google tuân thủ [Chính sách dữ liệu người dùng của Dịch vụ API Google](https://developers.google.com/terms/api-services-user-data-policy), bao gồm các yêu cầu Sử dụng hạn chế (Limited Use).

## 4. Cập nhật ứng dụng

Ứng dụng liên hệ GitHub để tìm phiên bản mới: khi bạn mở ứng dụng, khi bạn yêu cầu, và khoảng mỗi ngày một lần ở chế độ nền nếu bật kiểm tra hằng ngày. Ứng dụng chỉ tải phiên bản mới sau khi bạn đồng ý. Các yêu cầu này kèm mã truy cập bạn đã nhập, mã chỉ cho phép ứng dụng đọc các tệp cập nhật của nó. Chúng không chứa thẻ của bạn hay thông tin nào về tài khoản Google. Như mọi trang web, GitHub thấy địa chỉ IP của điện thoại; [tuyên bố về quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) giải thích họ xử lý địa chỉ đó như thế nào. Bạn có thể tắt kiểm tra hằng ngày hoặc xóa mã truy cập trong phần cài đặt của ứng dụng; khi không có mã, ứng dụng không liên hệ GitHub.

Việc này cần hai quyền của Android. **Cài ứng dụng từ nguồn này** chỉ cần khi bạn chọn cập nhật, vì ứng dụng tự chuyển phiên bản mới cho trình cài đặt của Android. **Thông báo** được hỏi sau khi bạn đã lưu mã truy cập, và chỉ dùng để báo có phiên bản mới hoặc đã cập nhật xong. Cả hai quyền không gửi dữ liệu nào đi; không cấp quyền thì bạn vẫn học bình thường.

Các phiên bản đến 1.0.5 thì kiểm tra một liên kết Google Drive công khai. Yêu cầu đó cũng không chứa thẻ hay dữ liệu tài khoản của bạn.

## 5. Xóa dữ liệu và gỡ quyền truy cập

- Đăng xuất sẽ xóa mã đăng nhập. Thẻ vẫn nằm trên điện thoại ở trạng thái ẩn, chờ lần đăng nhập sau của chính tài khoản đó.
- Xóa mã truy cập trong phần cài đặt của ứng dụng sẽ xóa mã khỏi điện thoại.
- Gỡ ứng dụng hoặc xóa dữ liệu ứng dụng sẽ xóa mọi thứ nó lưu trên điện thoại. Các tệp trong Google Drive của bạn không bị ảnh hưởng.
- Bạn có thể gỡ quyền truy cập của ứng dụng bất cứ lúc nào trong [Tài khoản Google](https://myaccount.google.com/connections).

## 6. Trẻ em

Ứng dụng không hướng tới trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu của trẻ em.

## 7. Thay đổi chính sách

Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày "Cập nhật lần cuối" ở trên.

## 8. Liên hệ

Câu hỏi hoặc yêu cầu về quyền riêng tư: Hoàng Dũng IT, email [hoangdung.proelsalo@gmail.com](mailto:hoangdung.proelsalo@gmail.com).
