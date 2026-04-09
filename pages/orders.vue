<script setup>
const orders = ref([
  { 
    id: 1,
    title: 'Длинное название прихода для проверки', 
    productsCount: 21,
    dateFull: '06 / Апр / 2017', 
    dateShort: '04 / 12',
    priceUSD: '2500.00',
    priceUAH: '65000.50' 
  },
  { 
    id: 2,
    title: 'Длинное название прихода', 
    productsCount: 25,
    dateFull: '14 / Авг / 2019', 
    dateShort: '04 / 12',
    priceUSD: '500.00',
    priceUAH: '5000.50' 
  },
  { 
    id: 3,
    title: 'Длинное название прихода для', 
    productsCount: 12,
    dateFull: '06 / Янв / 2023', 
    dateShort: '04 / 12',
    priceUSD: '200.00',
    priceUAH: '600.50' 
  },
  { 
    id: 4,
    title: 'Длинное название прихода', 
    productsCount: 3,
    dateFull: '06 / Cен / 2023', 
    dateShort: '04 / 12',
    priceUSD: '750.00',
    priceUAH: '46700.50' 
  }
]);
</script>

<template>
  <div class="orders container-fluid px-5 py-5">
    <header class="d-flex orders__header align-items-center">
      <button class="btn btn-success rounded-circle me-3 shadow-sm d-flex align-items-center justify-content-center">
        <i class="bi bi-plus-lg"></i>
      </button>
      <h2 class="fw-bold mb-0">Приходы / {{ orders.length }}</h2>
    </header>

    <div>
      <div class="orders__list">
        <OrderCard 
          v-for="item in orders"
          :key="item.id"
          :order="item"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
  .orders__header {
    margin-bottom: 60px;
  }

  .btn {
    width: 40px;
    height: 40px;
  }

  .btn i {
    margin-top: 2px;
    margin-left: -2px;
  }
</style>