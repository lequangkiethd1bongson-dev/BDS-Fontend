<template>
  <div class="client-layout">
    <Navbar />

    <main>
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from "@/components/common/Navbar.vue"
import Footer from "@/components/common/Footer.vue"
</script>