<template>
  <div class="auth-overlay" v-if="isVisible" @click.self="closeModal">
    <div class="auth-modal">
      <button class="close-btn" @click="closeModal">&times;</button>

      <div class="auth-container">
        <!-- Left Side: Branding / Image -->
        <div class="auth-banner">
          <div class="banner-content">
            <h2>Khám phá không gian sống mơ ước</h2>
            <p>Hàng ngàn bất động sản cao cấp đang chờ bạn khám phá.</p>
          </div>
        </div>

        <div class="auth-form-wrapper">
          
          <!-- LOGIN FORM -->
          <transition name="fade" mode="out-in">
            <div v-if="currentView === 'login'" key="login" class="auth-form-content">
              <h3>Đăng Nhập</h3>
              <p class="subtitle">Chào mừng bạn quay trở lại!</p>

              <form @submit.prevent="handleLogin">
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Nhập email của bạn" required />
                </div>
                <div class="form-group">
                  <label>Mật khẩu</label>
                  <input type="password" placeholder="Nhập mật khẩu" required />
                </div>
                
                <div class="form-actions-row">
                  <label class="remember-me">
                    <input type="checkbox" /> Ghi nhớ đăng nhập
                  </label>
                  <a href="#" class="forgot-link" @click.prevent="currentView = 'forgot'">Quên mật khẩu?</a>
                </div>

                <button type="submit" class="btn-primary">Đăng Nhập</button>
              </form>
              
              <div class="auth-divider"><span>Hoặc</span></div>
              
              <div class="social-login">
                <button type="button" class="btn-social google" @click="loginWithGoogle">
  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
  Google
</button>
                <button type="button" class="btn-social facebook" @click="loginWithFacebook">
  <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" />
  Facebook
</button>
              </div>

              <p class="switch-mode">
                Chưa có tài khoản? <a href="#" @click.prevent="currentView = 'register'">Đăng ký ngay</a>
              </p>
            </div>

            <!-- REGISTER FORM -->
            <div v-else-if="currentView === 'register'" key="register" class="auth-form-content">
              <h3>Tạo Tài Khoản</h3>
              <p class="subtitle">Tham gia cộng đồng bất động sản của chúng tôi</p>

              <form @submit.prevent="handleRegister">
                <div class="form-group">
                  <label>Họ và tên</label>
                  <input type="text" placeholder="Nhập họ tên của bạn" required />
                </div>
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Nhập email" required />
                </div>
                <div class="form-group">
                  <label>Mật khẩu</label>
                  <input type="password" placeholder="Tạo mật khẩu" required />
                </div>
                <div class="form-group">
                  <label>Xác nhận mật khẩu</label>
                  <input type="password" placeholder="Nhập lại mật khẩu" required />
                </div>

                <button type="submit" class="btn-primary">Đăng Ký</button>
              </form>

              <p class="switch-mode">
                Đã có tài khoản? <a href="#" @click.prevent="currentView = 'login'">Đăng nhập</a>
              </p>
            </div>

            <!-- FORGOT PASSWORD FORM -->
            <div v-else-if="currentView === 'forgot'" key="forgot" class="auth-form-content">
              <h3>Khôi Phục Mật Khẩu</h3>
              <p class="subtitle">Nhập email của bạn để nhận liên kết đặt lại mật khẩu.</p>

              <form @submit.prevent="handleForgot">
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Nhập email của bạn" required />
                </div>

                <button type="submit" class="btn-primary">Gửi Liên Kết</button>
              </form>

              <p class="switch-mode">
                <a href="#" @click.prevent="currentView = 'login'">← Quay lại Đăng nhập</a>
              </p>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';
// 1. Import hàm từ thư viện
import { googleTokenLogin } from 'vue3-google-login';

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

// 'login', 'register', 'forgot'
const currentView = ref('login');

const closeModal = () => {
  emit('close');
  setTimeout(() => {
    currentView.value = 'login';
  }, 300);
};

const handleLogin = () => {
  console.log('Login submitted');
};

const handleRegister = () => {
  console.log('Register submitted');
};

const handleForgot = () => {
  console.log('Forgot password submitted');
};

// 2. Thêm hàm xử lý đăng nhập Google
const loginWithGoogle = async () => {
  try {
    const response = await googleTokenLogin();
    console.log("Đăng nhập Google thành công. Token:", response.access_token);
    
    // TODO: Tại đây, bạn sẽ gọi API gửi `response.access_token` xuống Backend
    // Nếu Backend báo thành công, bạn sẽ lưu User vào Pinia/LocalStorage và đóng Modal
    // emit('close');
    
  } catch (error) {
    console.error("Đăng nhập bị hủy hoặc có lỗi:", error);
  }
};

// Hàm xử lý đăng nhập Facebook
const loginWithFacebook = () => {
  console.log("Bước 1: Đã nhận sự kiện click vào nút Facebook!");

  // Kiểm tra xem trình duyệt đã tải được SDK của Facebook chưa
  if (typeof window.FB === 'undefined') {
    alert("Lỗi: Không tìm thấy thư viện Facebook! Có thể do trình duyệt chặn quảng cáo hoặc lỗi mạng.");
    console.error("Window.FB is undefined");
    return;
  }

  console.log("Bước 2: Thư viện FB đã sẵn sàng, đang gọi popup đăng nhập...");
  
  window.FB.login((response) => {
    console.log("Bước 3: Facebook trả về kết quả:", response);
    
    if (response.authResponse) {
      console.log("Đăng nhập thành công! Token:", response.authResponse.accessToken);
    } else {
      console.warn("Người dùng đã tắt popup hoặc chưa cấp quyền.");
    }
  }, { scope: 'public_profile,email' });
};
</script>

<style scoped>
.auth-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}

.auth-modal {
  background: white;
  width: 90%;
  max-width: 900px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  font-size: 24px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: all 0.2s;
  z-index: 10;
}

.close-btn:hover {
  background: #f1f1f1;
  transform: scale(1.1);
}

.auth-container {
  display: flex;
  min-height: 550px;
}

.auth-banner {
  display: none;
  width: 45%;
  background: linear-gradient(135deg, rgba(49, 130, 206, 0.8), rgba(43, 108, 176, 0.9)), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800') center/cover;
  padding: 40px;
  color: white;
  position: relative;
}

@media (min-width: 768px) {
  .auth-banner {
    display: flex;
    align-items: flex-end;
  }
}

.banner-content h2 {
  font-size: 28px;
  margin-bottom: 12px;
  font-weight: 700;
  line-height: 1.3;
}

.banner-content p {
  font-size: 16px;
  opacity: 0.9;
  line-height: 1.5;
}

.auth-form-wrapper {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.auth-form-content {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.auth-form-content h3 {
  font-size: 28px;
  font-weight: 700;
  color: #1a202c;
  margin-bottom: 8px;
}

.subtitle {
  color: #718096;
  margin-bottom: 24px;
  font-size: 15px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 8px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 15px;
  transition: all 0.2s;
  background: #f7fafc;
}

.form-group input:focus {
  outline: none;
  border-color: #3182ce;
  background: white;
  box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
}

.form-actions-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  font-size: 14px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #4a5568;
  cursor: pointer;
}

.forgot-link {
  color: #3182ce;
  text-decoration: none;
  font-weight: 500;
}

.forgot-link:hover {
  text-decoration: underline;
}

.btn-primary {
  width: 100%;
  padding: 14px;
  background: #3182ce;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #2b6cb0;
}

.auth-divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 24px 0;
  color: #a0aec0;
  font-size: 14px;
}

.auth-divider::before, .auth-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e2e8f0;
}

.auth-divider span {
  padding: 0 16px;
}

.social-login {
  display: flex;
  gap: 16px;
}

.btn-social {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 8px;
  font-weight: 500;
  color: #4a5568;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-social img {
  width: 20px;
  height: 20px;
}

.btn-social:hover {
  background: #f7fafc;
  border-color: #cbd5e0;
}

.switch-mode {
  text-align: center;
  margin-top: 24px;
  color: #4a5568;
  font-size: 14px;
}

.switch-mode a {
  color: #3182ce;
  text-decoration: none;
  font-weight: 600;
}

.switch-mode a:hover {
  text-decoration: underline;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
