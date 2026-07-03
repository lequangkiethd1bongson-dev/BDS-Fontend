<template>
  <section class="property-section">

    <div class="container">

      <div class="property-grid">

        <div
          class="property-card"
          v-for="item in properties"
          :key="item.id"
        >

          <img
            :src="item.image"
            class="property-image"
          >

          <div class="property-content">

            <h3>{{ item.name }}</h3>

            <p class="location">
              📍 {{ item.location }}
            </p>

            <div class="info">

              <span>🛏 {{ item.bedroom }} PN</span>

              <span>🚿 {{ item.bathroom }} WC</span>

              <span>📐 {{ item.area }} m²</span>

            </div>

            <div class="price-row">

              <div class="price">
                {{ item.price }}
              </div>

              <a href="#" class="detail">
                Chi tiết →
              </a>

            </div>

          </div>

        </div>

      </div>

      <div class="view-more">

        <button>
          Xem thêm bất động sản
        </button>

      </div>

    </div>

  </section>
</template>

<script setup>

import "@/assets/styles/property.css"

const properties = [

{
id:1,
name:"Vinhomes Grand Park",
location:"Quận 2, TP.HCM",
bedroom:2,
bathroom:1,
area:68,
price:"₫ 2.800.000.000",
image:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
},

{
id:2,
name:"Villa Riviera Cove",
location:"Quận 2, TP.HCM",
bedroom:5,
bathroom:4,
area:450,
price:"₫ 35.000.000.000",
image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
},

{
id:3,
name:"The Metropole Studio",
location:"Quận 1, TP.HCM",
bedroom:1,
bathroom:1,
area:45,
price:"₫ 6.200.000.000",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
},

{
id:4,
name:"Vinhomes Grand Park",
location:"Quận 2, TP.HCM",
bedroom:2,
bathroom:1,
area:68,
price:"₫ 2.800.000.000",
image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
},

{
id:5,
name:"Villa Riviera Cove",
location:"Quận 2, TP.HCM",
bedroom:5,
bathroom:4,
area:450,
price:"₫ 35.000.000.000",
image:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
},

{
id:6,
name:"The Metropole Studio",
location:"Quận 1, TP.HCM",
bedroom:1,
bathroom:1,
area:45,
price:"₫ 6.200.000.000",
image:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
}

]

</script>
<style>
@import "@/assets/styles/property.css";
</style>