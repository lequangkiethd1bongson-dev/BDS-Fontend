<template>
  <div class="property-card">
    <img :src="property.image" class="property-image" />

    <div class="property-content">
      <h3>{{ property.name }}</h3>

      <p class="location">
        📍 {{ property.location }}
      </p>

      <div class="info">
        <span>🛏 {{ property.bedroom }} PN</span>
        <span>🚿 {{ property.bathroom }} WC</span>
        <span>📐 {{ property.area }} m²</span>
      </div>

      <div class="price-row">
        <span class="price">
          {{ property.price }}
        </span>

        <router-link
          :to="'/property/' + property.id"
          class="detail"
        >
          Chi tiết →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  property: Object
})
</script>