<template>
  <section class="hero">
    <!-- Slider Backgrounds -->
    <div 
      v-for="(image, index) in slides" 
      :key="index"
      class="hero-slide"
      :class="{ active: currentSlide === index }"
      :style="{ backgroundImage: `url(${image})` }"
    ></div>

    <div class="overlay">

      <div class="container hero-content">

        <span class="badge">
          Bất động sản uy tín
        </span>

        <h1>
          Tìm Ngôi Nhà Mơ Ước
          Của Bạn
        </h1>

        <p>
          Hàng nghìn căn hộ, nhà phố, biệt thự và đất nền
          đang chờ bạn khám phá.
        </p>

        <div class="hero-buttons">
          <button class="btn-primary">
            Khám phá ngay
          </button>

          <button class="btn-secondary">
            Liên hệ tư vấn
          </button>
        </div>

      </div>

    </div>

  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const slides = [
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600'
];

const currentSlide = ref(0);
let slideInterval = null;

onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length;
  }, 5000); // Đổi ảnh mỗi 5 giây
});

onUnmounted(() => {
  if (slideInterval) clearInterval(slideInterval);
});
</script>

<style scoped>
@import "@/assets/styles/hero.css";
</style>