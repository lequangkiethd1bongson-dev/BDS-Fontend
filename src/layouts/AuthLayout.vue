<template>
  <div class="auth-layout">
    <h2>Auth Layout</h2>
    <router-view></router-view>
  </div>
</template>

<script setup>
</script>

<style scoped>
.auth-layout {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #2d3a4b;
  color: white;
}
</style>
