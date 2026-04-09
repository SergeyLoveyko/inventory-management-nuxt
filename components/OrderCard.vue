<script setup lang="ts">
interface Order {
  id: number;
  title: string;
  productsCount: number;
  dateFull: string;
  dateShort: string;
  priceUSD: string;
  priceUAH: string;
}

defineProps<{
  order: Order;
}>();
</script>

<template>
  <article class="order-card d-flex align-items-center p-3 mb-2 bg-white border rounded shadow-sm">
    <div class="order-card__title text-truncate me-3 col-6">
      {{ order.title }}
    </div>
    <div class="col-6 d-flex align-items-center justify-content-between pe-4">
      <div class="order-card__products d-flex align-items-center">
        <button class="order-card__icon-btn btn btn-light rounded-circle me-3 border shadow-sm bg-white">
          <i class="bi bi-list-ul text-secondary"></i>
        </button>
        <div class="d-flex flex-column align-items-start">
          <span class="order-card__products-count d-block fw-bold h5 mb-0">{{ order.productsCount }}</span>
          <span class="text-muted small">Продукта</span>
        </div>
      </div>
      <!-- <div class="order-card__date text-center"> -->
      <div class="order-card__unit position-relative d-flex flex-column align-items-center">
        <span class="order-card__label position-absolute">{{ order.dateShort }}</span>
        <span class="order-card__value">{{ order.dateFull }}</span>
      </div>
      <div class="order-card__unit position-relative d-flex flex-column align-items-start">
        <span class="order-card__label position-absolute">
          {{ order.priceUSD }} <small class="text-muted">$</small>
        </span>
        <span class="order-card__value">
          {{ order.priceUAH }} <small class="text-muted">UAH</small>
        </span>
      </div>
      <div class="order-card__actions">
        <button class="btn text-secondary hover-danger p-0">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
  .order-card:hover {
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.1) !important;
  }

  .order-card__icon-btn {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all 0.3s ease;
  }

  .order-card__icon-btn:hover {
    background-color: #e2e4e5 !important;
  } 

  .order-card__icon-btn i {
    margin-top: 3px;
    margin-left: -7px;
    font-size: 1.7rem;
  }

  .order-card__title {
    text-decoration: underline;
    color: #76797c;
    cursor: pointer;
  }

  .order-card__products-count {
    color: #76797c;
  }
  
  .order-card__unit {
    min-width: 100px;
  }

  .order-card__label {
    top: -14px;
    left: 0;
    font-size: 0.7rem;
    color: #9da4aa;
  }

  .order-card__value {
    font-size: 0.95rem;
    color: #6f7172;
  }

  .small {
    font-size: 0.75rem;
  }

  .order-card__actions:hover i {
    transition: all 0.3s ease;
    color: #dc3545 !important;
  }
</style>