<template>

<nav>

    <div class="logo">

        <span>BDS Việt</span>

    </div>

    <ul>

        <li><router-link to="/">Trang chủ</router-link></li>

        <li><router-link to="/">Dự án</router-link></li>

        <li><router-link to="/">Mua bán</router-link></li>

        <li><router-link to="/">Cho thuê</router-link></li>

        <li><router-link to="/">Liên hệ</router-link></li>

    </ul>

    <button @click="showAuthModal = true">
        Đăng nhập
    </button>
</nav>

<AuthModal :isVisible="showAuthModal" @close="showAuthModal = false" />

</template>

<script setup>
import { ref } from 'vue';
import AuthModal from '@/components/auth/AuthModal.vue';

const showAuthModal = ref(false);
</script>