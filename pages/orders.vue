<script setup lang="ts">
const selectedOrderID = ref<number | null>(null);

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
  },
  { 
    id: 5,
    title: 'Длинное название прихода', 
    productsCount: 7,
    dateFull: '27 / Ноя / 2023', 
    dateShort: '04 / 12',
    priceUSD: '750.00',
    priceUAH: '46700.50' 
  }
]);

// const selectOrder = (id: number) => {
//   selectedOrderID.value = id;
// };

const currentOrder = computed(() => 
  orders.value.find(o => o.id === selectedOrderID.value)
);

// const closeDatails = () => {
//   selectedOrderID.value = null;
// };

</script>

<template>
  <div class="orders container-fluid px-5 py-5 overflow-hidden">
    <header class="d-flex orders__header align-items-center">
      <button class="btn btn-add-order btn-success rounded-circle me-3 shadow-sm d-flex align-items-center justify-content-center">
        <i class="bi bi-plus-lg"></i>
      </button>
      <h2 class="fw-bold mb-0">Приходы / {{ orders.length }}</h2>
    </header>

    <div class="row gx-4 flex-nowrap">
        <div :class="selectedOrderID ? 'col-4' : 'col-12'" class="orders__list">
          <OrderCard                 
            v-for="order in orders"
            :key="order.id"
            :order="order"
            :is-active="selectedOrderID !== null"
            :is-selected="selectedOrderID === order.id"
            @open-details="selectedOrderID = order.id"
          />
        </div>

        <div v-if="selectedOrderID" class="col-8">
          <div class="order-details bg-white border shadow-sm p-4 position-relative">
            <button
              class="order-details__close-btn shadow-sm"
              @click="selectedOrderID = null"
            >
              <i class="bi bi-x-lg text-secondary"></i>
            </button>

            <h4 class="fw-bold mb-3">{{ currentOrder?.title }}</h4>
            <button>
              <i class="bi bi-plus-circle-fill me-2 fs-5"></i>
              <span class="fx-bold">Добавить продукт</span>
            </button>

            <div class="products-list">
              <span>Products List</span>
            </div>

          </div>
        </div>

    </div>
  </div>
</template>

<style scoped>
  .orders__header {
    margin-bottom: 60px;
  }

  .btn-add-order{
    width: 40px;
    height: 40px;
  }

  .btn-add-order i {
    margin-top: 2px;
    margin-left: -2px;
  }

  .orders__list {
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .order-details__close-btn {
    position: absolute;
    top: -22px;
    right: -20px;
    width: 40px;
    height: 40px;
    background: white;
    border: 1px solid #dee2e6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    z-index: 10;
  }

  .order-details__close-btn i {
    margin-top: 1px;
    margin-left: 5px;
  }

  .order-details__close-btn:hover {
    background: #f8f9fa;
  }
</style>