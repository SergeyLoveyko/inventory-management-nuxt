<script setup lang="ts">
import { useInventoryStore } from '@/stores/useInventory';
import { onMounted } from 'vue'

interface OrderItem {
  id: number;
  title: string;
  productsCount?: number;
}

const store = useInventoryStore();

const selectedOrderID = ref<number | null>(null);
const isDeleteModalOpen = ref(false);
const selectedItem = ref<OrderItem | null>(null);

onMounted(() => {
  store.fetchAllData();
})
  
const currentOrder = computed(() => 
  store.orders.find(o => o.id === selectedOrderID.value)
);

const currentOrderProducts = computed(() => 
  store.products.filter(p => p.order === selectedOrderID.value)
);

const openModal = (order: OrderItem) => {
  selectedItem.value = order;
  isDeleteModalOpen.value = true;
};

const handleDelete = async () => {
  if (selectedItem.value) {
    await store.removeOrder(selectedItem.value.id);
  }

  isDeleteModalOpen.value = false;
  selectedItem.value = null;
  selectedOrderID.value = null;
}

// interface Order {
//   id: number;
//   title: string;
//   productsCount: number;
// }


// const orders = ref([
//   { 
//     id: 1,
//     title: 'Длинное название прихода для проверки', 
//     productsCount: 21,
//     dateFull: '06 / Апр / 2017', 
//     dateShort: '04 / 12',
//     priceUSD: '2500.00',
//     priceUAH: '65000.50' 
//   },
//   { 
//     id: 2,
//     title: 'Длинное название прихода', 
//     productsCount: 25,
//     dateFull: '14 / Авг / 2019', 
//     dateShort: '04 / 12',
//     priceUSD: '500.00',
//     priceUAH: '5000.50' 
//   },
//   { 
//     id: 3,
//     title: 'Длинное название прихода для', 
//     productsCount: 12,
//     dateFull: '06 / Янв / 2023', 
//     dateShort: '04 / 12',
//     priceUSD: '200.00',
//     priceUAH: '600.50' 
//   },
//   { 
//     id: 4,
//     title: 'Длинное название прихода', 
//     productsCount: 3,
//     dateFull: '06 / Cен / 2023', 
//     dateShort: '04 / 12',
//     priceUSD: '750.00',
//     priceUAH: '46700.50' 
//   },
//   { 
//     id: 5,
//     title: 'Длинное название прихода', 
//     productsCount: 7,
//     dateFull: '27 / Ноя / 2023', 
//     dateShort: '04 / 12',
//     priceUSD: '750.00',
//     priceUAH: '46700.50' 
//   }
// ]);

// const products = ref([
//   {
//     id: 1,
//     title: 'Samsung Monitor G5 27',
//     serialNumber: 'SN-777-999',
//     status: 'free',
//     type: 'Monitor'
//   },
//   {
//     id: 2,
//     title: 'HP Monitor G5 19',
//     serialNumber: 'SN-777-999',
//     status: 'free',
//     type: 'Monitor'
//   },
//   {
//     id: 3,
//     title: 'LG Monitor G5 24',
//     serialNumber: 'SN-444-557',
//     status: 'repair',
//     type: 'Monitor'
//   },
//   {
//     id: 3,
//     title: 'Lenova Monitor G5 19',
//     serialNumber: 'SN-222-444',
//     status: 'free',
//     type: 'Monitor'
//   }
// ]);

// const selectOrder = (id: number) => {
//   selectedOrderID.value = id;
// };

// const currentOrder = computed(() => 
//   orders.value.find(o => o.id === selectedOrderID.value)
// );

// const openModal = (order: Order) => {
//   selectedItem.value = order;
//   isDeleteModalOpen.value = true;
// };

// const handleDelete = () => {
//   if (selectedItem.value) {
//     orders.value = orders.value.filter(o => o.id !== selectedItem.value!.id);
//   }
//   isDeleteModalOpen.value = false;
//   selectedItem.value = null;
// }

// const closeDatails = () => {
//   selectedOrderID.value = null;
// };

</script>

<template>
  <div class="orders container-fluid position-relative min-vh-100 overflow-hidden">
    <header class="d-flex orders__header align-items-center">
      <button class="btn btn-add-order btn-success rounded-circle me-3 shadow-sm d-flex align-items-center justify-content-center">
        <i class="bi bi-plus-lg"></i>
      </button>
      <h2 class="fw-bold mb-0">Приходы / {{ store.orders.length }}</h2>
    </header>

    <div class="row gx-4 flex-nowrap">
      <div :class="selectedOrderID ? 'col-4' : 'col-12'" class="orders__list">
        <OrderCard                 
          v-for="order in store.orders"
          :key="order.id"
          :order="{
            ...order,
            productsCount: store.getProductsCount(order.id),
            priceUSD: store.getOrderTotal(order.id).usd.toFixed(2),
            priceUAH: store.getOrderTotal(order.id).uah.toFixed(2)
          }"
          :is-active="selectedOrderID !== null"
          :is-selected="selectedOrderID === order.id"
          @open-details="selectedOrderID = order.id"
          @delete-request="openModal"
        />
      </div>

      <div v-if="selectedOrderID" class="col-8">
        <div class="order-details bg-white border shadow-sm pt-4 position-relative">
          <button
            class="order-details__close-btn shadow-sm"
            @click="selectedOrderID = null"
          >
            <i class="bi bi-x-lg text-secondary"></i>
          </button>

          <div class="order-details__top">
            <h4 class="fw-bold mb-3">{{ currentOrder?.title }}</h4>
            <button class="order-details__add-btn">
              <i class="bi bi-plus-circle-fill me-2 fs-5"></i>
              <span class="fx-bold">Добавить продукт</span>
            </button>
          </div>

          <div class="products-list">
            <ProductCard 
              v-for="product in currentOrderProducts"
              :key="product.id"
              :product="{
                ...product,
                serialNumber: product.serialNumber.toString(),
                status: 'free'  
              }"
            />
          </div>

        </div>
      </div>

    </div>
    <ModalsDeleteModal 
      :show="isDeleteModalOpen"
      :title="selectedItem?.title"
      :sub-title="selectedItem?.productsCount + ' Продуктов'"
      type="order"
      @close="isDeleteModalOpen = false"
      @confirm="handleDelete"
    />
  </div>
</template>

<style scoped>
  .orders {
    padding: 70px 70px 20px 130px;
  }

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
    transition: all 0.5s ease-in-out;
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
    justify-content: center;
    cursor: pointer;
    z-index: 10;
  }

  .order-details__close-btn i {
    margin-top: 2px;
    margin-left: 2px;
  }

  .order-details__close-btn:hover {
    background: #f8f9fa;
  }

  .order-details__top {
    margin-left: 35px;
  }

  .order-details__add-btn {
    display: flex;
    align-items: center;
    background: transparent;
    border: none;
    color: #7fd439;
    font-weight: 600;
    padding: 0;
    margin-bottom: 25px;
    transition: all 0.3s ease;
  }

  .order-details__add-btn:hover {
    color: #70bb32;
  }

  .order-details__add-btn i {
    font-size: 1.2rem;
  }
</style>