<template>
  <div class="property-detail-overlay" v-if="isVisible" @click.self="closeDetail">
    <div class="property-detail-modal">
      <button class="close-btn" @click="closeDetail">&times;</button>
      
      <div v-if="property" class="detail-content">
        <div class="image-gallery">
          <img :src="property.image" :alt="property.name" class="main-image" />
        </div>
        
        <div class="info-section">
          <h2>{{ property.name }}</h2>
          <p class="location">📍 {{ property.location }}</p>
          <h3 class="price">{{ property.price }}</h3>
          
          <div class="specs">
            <div class="spec-item">
              <span class="icon">🛏</span>
              <span class="value">{{ property.bedroom }} Phòng ngủ</span>
            </div>
            <div class="spec-item">
              <span class="icon">🚿</span>
              <span class="value">{{ property.bathroom }} Phòng tắm</span>
            </div>
            <div class="spec-item">
              <span class="icon">📐</span>
              <span class="value">{{ property.area }} m² Diện tích</span>
            </div>
          </div>
          
          <div class="description">
            <h4>Mô tả chi tiết</h4>
            <p>
              Căn hộ {{ property.name }} tọa lạc tại {{ property.location }} mang đến không gian sống đẳng cấp với thiết kế hiện đại, tiện nghi vượt trội. Phù hợp cho những gia đình tìm kiếm sự thoải mái và tiện lợi.
            </p>
          </div>
          
          <div class="action-buttons">
            <button class="btn-primary">Liên hệ tư vấn</button>
            <button class="btn-secondary">Lưu tin</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  property: {
    type: Object,
    default: null
  },
  isVisible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

const closeDetail = () => {
  emit('close');
};
</script>

<style scoped>
.property-detail-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.property-detail-modal {
  background: white;
  width: 90%;
  max-width: 900px;
  max-height: 90vh;
  border-radius: 16px;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.4s ease;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: white;
  border: none;
  font-size: 28px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: all 0.2s;
  z-index: 10;
}

.close-btn:hover {
  background: #f1f1f1;
  transform: scale(1.05);
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .detail-content {
    grid-template-columns: 1fr 1fr;
  }
}

.main-image {
  width: 100%;
  height: 100%;
  min-height: 300px;
  object-fit: cover;
  border-radius: 16px 16px 0 0;
}

@media (min-width: 768px) {
  .main-image {
    border-radius: 16px 0 0 16px;
  }
}

.info-section {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-section h2 {
  margin: 0;
  font-size: 28px;
  color: #1a1a1a;
  font-family: 'Inter', sans-serif;
}

.location {
  color: #666;
  font-size: 16px;
  margin: 0;
}

.price {
  font-size: 24px;
  color: #e53e3e;
  margin: 8px 0;
}

.specs {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: #4a5568;
}

.description h4 {
  margin-bottom: 8px;
  font-size: 18px;
}

.description p {
  color: #4a5568;
  line-height: 1.6;
}

.action-buttons {
  display: flex;
  gap: 16px;
  margin-top: auto;
  padding-top: 24px;
}

.btn-primary, .btn-secondary {
  flex: 1;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-primary {
  background: #3182ce;
  color: white;
}

.btn-primary:hover {
  background: #2b6cb0;
}

.btn-secondary {
  background: #edf2f7;
  color: #2d3748;
}

.btn-secondary:hover {
  background: #e2e8f0;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
