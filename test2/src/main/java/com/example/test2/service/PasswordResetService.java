package com.example.test2.service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.test2.entity.PasswordResetToken;
import com.example.test2.entity.User;
import com.example.test2.repository.PasswordResetRepository;
import com.example.test2.repository.UserRepository;

import jakarta.mail.internet.MimeMessage; // Thêm import MimeMessage
import jakarta.transaction.Transactional;

@Service
@Transactional
public class PasswordResetService {
    private final PasswordResetRepository resetRepo;
    private final UserRepository userRepo;
    private final JavaMailSender mailSender;
    private final PasswordEncoder passwordEncoder;

    public PasswordResetService(PasswordResetRepository resetRepo, UserRepository userRepo, JavaMailSender mailSender,
            PasswordEncoder passwordEncoder) {
        this.resetRepo = resetRepo;
        this.userRepo = userRepo;
        this.mailSender = mailSender;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Gửi mã OTP khôi phục mật khẩu qua email (sử dụng HTML template).
     * @param email Email người dùng.
     * @return Thông báo đã gửi OTP.
     */
    public String sendOtp(String email) {
        // 1. Kiểm tra sự tồn tại của email
        Optional<User> userOpt = userRepo.findByEmail(email);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Email khong ton tai trong he thong");
        }

        // 2. Tạo OTP và lưu vào database
        String otp = String.format("%06d", new Random().nextInt(999999));
        PasswordResetToken token = PasswordResetToken.builder()
                .email(email)
                .otp(otp)
                .expiryTime(LocalDateTime.now().plusMinutes(1)) // Hạn dùng 1 phút
                .build();
        resetRepo.save(token);

        // 3. Chuẩn bị và gửi email HTML
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8"); // true cho phép gửi HTML

            helper.setTo(email);
            helper.setSubject("🔐 Mã OTP khôi phục mật khẩu của bạn");

            String htmlContent = buildHtmlEmail(otp);
            helper.setText(htmlContent, true); // Thiết lập nội dung là HTML

            mailSender.send(message);

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Lỗi khi gửi email OTP: " + e.getMessage());
        }

        return "Da gui OTP toi email: " + email;
    }

    /**
     * Phương thức xây dựng nội dung email dưới dạng HTML đẹp mắt
     */
    private String buildHtmlEmail(String otp) {
        // Bạn có thể tùy chỉnh thêm CSS để email đẹp hơn
        String html = "<html>" +
                "<body style='font-family: Arial, sans-serif; padding: 20px; color: #333; background-color: #f4f4f4;'>" +
                "   <div style='max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); border-top: 5px solid #007bff;'>" +
                "       <h2 style='color: #007bff; text-align: center; margin-bottom: 25px;'>Yêu cầu Đặt lại Mật khẩu</h2>" +
                "       <p style='font-size: 16px;'>Chào bạn,</p>" +
                "       <p style='font-size: 16px;'>Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. Vui lòng sử dụng mã xác thực sau:</p>" +
                "       <div style='text-align: center; margin: 30px 0;'>" +
                "           <span style='background-color: #f0f8ff; color: #007bff; font-size: 30px; padding: 15px 30px; border: 2px dashed #007bff; border-radius: 6px; font-weight: bold; letter-spacing: 5px; display: inline-block;'>" +
                                otp +
                "           </span>" +
                "       </div>" +
                "       <p style='color: #dc3545; font-weight: bold; text-align: center; font-size: 14px;'>Mã OTP này chỉ có hiệu lực trong vòng 1 phút (60 giây).</p>" +
                "       <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'/>" +
                "       <p style='font-size: 14px; color: #666;'>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.</p>" +
                "       <p style='font-size: 14px;'>Trân trọng,<br>Đội ngũ Hỗ trợ của bạn</p>" +
                "   </div>" +
                "</body>" +
                "</html>";
        return html;
    }

    /**
     * Thực hiện việc đặt lại mật khẩu sau khi xác thực OTP.
     */
    public String resetPassword(String email, String otp, String newPassword) {
        PasswordResetToken token = resetRepo.findByEmailAndOtp(email, otp)
                .orElseThrow(() -> new RuntimeException("OTP không đúng hoặc đã hết hạn"));

        if (token.getExpiryTime().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP đã hết hạn");
        }

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email không tồn tại"));
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepo.save(user);

        resetRepo.delete(token);
        return "Đặt lại mật khẩu thành công.";
    }
}