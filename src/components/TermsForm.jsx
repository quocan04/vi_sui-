import React from "react";

export default function TermsForm({ agreeTerms, setAgreeTerms, onContinue }) {
  return (
    <div className="form fadeIn">
      <h2>Nội quy</h2>
      <p>1. Chấp Nhận Điều Khoản

Bằng việc truy cập website, bạn xác nhận rằng:

Bạn đã đọc, hiểu và đồng ý với các Điều khoản sử dụng này.

Nếu bạn không đồng ý với bất kỳ điều khoản nào, xin vui lòng không sử dụng website.



---

2. Quyền Sử Dụng Website

Bạn được phép:

Truy cập và sử dụng các nội dung phục vụ cho mục đích cá nhân hoặc phi thương mại.

Chia sẻ nội dung của website dưới điều kiện tuân thủ bản quyền và dẫn nguồn đầy đủ.


Bạn không được phép:

Sao chép, chỉnh sửa, phân phối, bán hoặc khai thác nội dung cho mục đích thương mại khi chưa được cho phép.

Can thiệp hoặc phá hoại website (gửi virus, tấn công mạng, khai thác lỗ hổng…).



---

3. Tài Khoản Thành Viên (Nếu Có)

Khi tạo tài khoản:

Bạn phải cung cấp thông tin chính xác và cập nhật.

Bạn chịu trách nhiệm bảo mật tài khoản và mật khẩu.

Mọi hoạt động diễn ra trên tài khoản của bạn đều được coi là do bạn thực hiện.


Website có quyền khóa hoặc xóa tài khoản nếu phát hiện hành vi vi phạm.


---

4. Quyền Sở Hữu Trí Tuệ

Tất cả nội dung trên website bao gồm:

Văn bản

Hình ảnh

Video

Logo

Thiết kế

Mã nguồn


… đều thuộc sở hữu của [Tên Website] hoặc đối tác. Mọi hành vi sử dụng trái phép đều bị nghiêm cấm.


---

5. Hành Vi Bị Cấm

Người dùng không được:

Vi phạm pháp luật khi sử dụng website.

Đưa nội dung độc hại, phản cảm, bôi nhọ hoặc vi phạm quyền của người khác.

Thu thập dữ liệu trái phép (data scraping).

Giả mạo website hoặc mạo danh người khác.



---

6. Nội Dung Do Người Dùng Cung Cấp

Khi bạn cung cấp nội dung (bình luận, bài viết, tài liệu…):

Bạn bảo đảm nội dung đó không vi phạm pháp luật.

Bạn cho phép website sử dụng nội dung theo hướng phi độc quyền.

Website có quyền chỉnh sửa, gỡ bỏ bất kỳ nội dung nào vi phạm hoặc không phù hợp.



---

7. Miễn Trừ Trách Nhiệm

Website không chịu trách nhiệm đối với:

Thiệt hại do lỗi kỹ thuật, sự cố mạng, hoặc gián đoạn dịch vụ.

Nội dung do người dùng đăng tải.

Thiệt hại từ việc bạn sử dụng thông tin trên website mà không kiểm chứng.



---

8. Liên Kết Đến Bên Thứ Ba

Website có thể chứa liên kết đến trang web khác. Chúng tôi không chịu trách nhiệm về:

Nội dung

Bảo mật

Chính sách của bên thứ ba


Bạn nên tự đánh giá trước khi truy cập.


---

9. Bảo Mật & Quyền Riêng Tư

Việc thu thập và sử dụng dữ liệu cá nhân được nêu rõ trong Chính sách Bảo mật của website.


---

10. Thay Đổi Điều Khoản

Website có quyền cập nhật hoặc thay đổi điều khoản sử dụng bất kỳ lúc nào. Phiên bản cập nhật sẽ có hiệu lực ngay khi đăng tải.


---

11. Luật Áp Dụng

Các điều khoản này được điều chỉnh bởi pháp luật Việt Nam. Mọi tranh chấp sẽ được giải quyết tại tòa án có thẩm quyền.


---

12. Liên Hệ

Nếu bạn có câu hỏi, vui lòng liên hệ:

Email: [email@website.com]
Hotline: [Số điện thoại]
Địa chỉ: [Địa chỉ công ty]
</p>
      <button className="btn" disabled={!agreeTerms} onClick={onContinue}>Tiếp tục</button>
    </div>
  );
}
