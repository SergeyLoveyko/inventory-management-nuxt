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

const { locale } = useI18n();
const currentLang = computed(() => locale.value);

onMounted(async () => {
  await store.fetchAllData();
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
</script>

<template>
  <div class="orders container-fluid position-relative min-vh-100 overflow-hidden">
    <header class="d-flex orders__header align-items-center">
      <button class="btn btn-add-order btn-success rounded-circle me-3 shadow-sm d-flex align-items-center justify-content-center">
        <i class="bi bi-plus-lg"></i>
      </button>
      <h2 class="fw-bold mb-0">{{ $t('orders') }} / {{ store.orders.length }}</h2>
    </header>

    <div v-if="store.isLoading" class="d-flex justify-content-center align-items-center p-5 mt-5">
      <div class="spinner-border text-success" role="status"></div>
      <span class="ms-3 fw-bold">Загрузка данных...</span>
    </div>

    <div v-else-if="store.orders.length > 0"  class="row gx-4 flex-nowrap">
      <div :class="selectedOrderID ? 'col-4' : 'col-12'" class="orders__list">
        <TransitionGroup name="list">
          <OrderCard                 
            v-for="order in store.orders"
            :key="order.id"
            :order="{
              ...order,
              dateFull: formatDateFull(order.dateFull, currentLang),
              productsCount: store.getProductsCount(order.id),
              priceUSD: store.getOrderTotal(order.id).usd.toFixed(2),
              priceUAH: store.getOrderTotal(order.id).uah.toFixed(2)
            }"
            :is-active="selectedOrderID !== null"
            :is-selected="selectedOrderID === order.id"
            @open-details="selectedOrderID = order.id"
            @delete-request="openModal"
          />
        </TransitionGroup>
      </div>

      <div v-if="selectedOrderID" class="col-8">
        <Transition name="fade-slide" mode="out-in">
          <div :key="selectedOrderID" class="order-details bg-white border shadow-sm pt-4 position-relative">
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
                <span class="fx-bold">{{ $t('add_product') }}</span>
              </button>
            </div>

            <div class="products-list">
                <ProductCard 
                  v-for="product in currentOrderProducts"
                  :key="product.id"
                  :product="{
                    ...product,
                    serialNumber: product.serialNumber.toString(), 
                  }"
                />
            </div>

          </div>
        </Transition>
      </div>
    </div>

    <div v-else class="empty-state d-flex flex-column alingn-items-center justify-content-center text-center">
      <div class="empty-state__icon mb-4">
        <i class="bi bibox-seam display-1 text-muted"></i>
      </div>
      <h3 class="fw-bold mb-3">{{ $t('no_orders_title') }}</h3>
      <p class="text-muted mb-4">
        {{ $t('no_orders_desc') }}
      </p>
      <NuxtLink to="settings" class="btn btn-outline-success w-100 py-2 fw-bold py-2 rounded-pill shadow-sm">
        {{ $t('go_to_settings') }}
      </NuxtLink>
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
    padding-left: 42px;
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

  .list-enter-active, .list-leave-active {
    transition: all 0.5s ease;
  }
  .list-enter-from, .list-leave-to {
    opacity: 0;
    transform: translateX(-30px);
  }

  .list-move {
    transition: transform 0.5s ease;
  }

  .slide-enter-active, .slide-leave-active {
    transition: all 0.4s ease-out;
  }
  .slide-enter-from, .slide-leave-to {
    opacity: 0;
    transform: translateX(50px);
  }

  .fade-slide-enter-active,
  .fade-slide-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  .fade-slide-enter-from {
    opacity: 0;
    transform: translateX(30px);
  }

  .fade-slide-leave-to {
    opacity: 0;
    transform: translateX(-30px);
  }

  .order-details {
    width: 100%;
  }

  .empty-state {
    height: 60vh;
  }
  .empty-state__icon i {
    opacity: 0.3;
  }
</style>