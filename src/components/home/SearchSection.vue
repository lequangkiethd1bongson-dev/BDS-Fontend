<template>
<section class="search-section">
  <div class="search-container">
    <h2 class="section-title">
      <span class="dark-blue">Bất Động Sản</span> <span class="gold">Nổi Bật</span>
    </h2>

    <div class="search-box">
    
    <!-- Top Search Input -->
    <div class="search-input-row">
      <span class="icon">🔍</span>
      <input type="text" placeholder="Tìm theo tên dự án, vị trí..." />
    </div>

    <!-- Filter Categories -->
    <div class="filter-categories-row">
      
      <!-- Loại BĐS -->
      <div class="filter-group">
        <label>LOẠI BẤT ĐỘNG SẢN</label>
        <div class="button-group">
          <button class="active">TẤT CẢ</button>
          <button>CĂN HỘ</button>
          <button>BIỆT THỰ</button>
          <button>STUDIO</button>
        </div>
      </div>

      <!-- Mục đích -->
      <div class="filter-group border-left">
        <label>MỤC ĐÍCH</label>
        <div class="button-group">
          <button class="active">TẤT CẢ</button>
          <button>MUA / BÁN</button>
          <button>CHO THUÊ</button>
        </div>
      </div>

      <!-- Khu vực -->
      <div class="filter-group border-left">
        <label>KHU VỰC</label>
        <div class="location-group">
          <div class="select-wrapper">
            <span class="icon">📍</span>
            <select>
              <option>TẤT CẢ</option>
              <option>Quận 1</option>
              <option>Quận 2</option>
            </select>
          </div>
          <button class="btn-outline-dashed">
            <span class="icon">🧭</span> TÌM KIẾM QUANH ĐÂY
          </button>
        </div>
      </div>

    </div>

    <!-- Khoảng Giá -->
    <div class="price-range-row">
      <label>KHOẢNG GIÁ <span class="sub-label">(CHỌN BÁN HOẶC THUÊ ĐỂ LỌC THEO GIÁ)</span></label>
      <div class="price-slider-placeholder">
        <!-- Khu vực hiển thị thanh trượt giá hoặc khoảng giá (tùy chỉnh sau) -->
      </div>
    </div>

    <!-- Kết quả -->
    <div class="results-row">
      <span>6 kết quả</span>
    </div>

  </div>
  </div>
</section>
</template>

<style scoped>
@import "@/assets/styles/search.css";
</style>