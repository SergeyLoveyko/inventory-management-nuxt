<script setup lang="ts">
interface Product {
  id: number;
  title: string;
  serialNumber: string;
  status: string;
  type: string;
}

defineProps<{
  product: Product
}>();
</script>

<template>
  <div class="product-card d-flex align-items-center bg-white border-top py-2 pe-3">
    <div 
      class="product-card__status-dot me-4"
      :class="`product-card__status-dot--${product.status}`"
    >
    </div>

    <div class="product-card__icon me-4">
      <i class="bi bi-display fs-4 text-secondary"></i>
    </div>

    <div class="product-card__info d-flex flex-column flex-grow-1">
      <span class="product-card__title fw-bold text-secondary">{{ product.title }}</span>
      <span class="product-card__sn text-muted small">{{ product.serialNumber }}</span>
    </div>

    <div class="product-card__status-text">
      <span :class="`product-card__status-text--${product.status}`">
        {{ product.status === 'free' ? 'Свободен' : 'В ремонте' }}
      </span>
    </div>

    <div class="product-card__actions">
      <button class="btn btn-link text-secondary p-0 border-0">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
  .product-card {
    position: relative;
    padding-left: 40px;
    transition: all 0.2s ease;
    border-top: 2px solid #eef2f5 !important;
  }

  .product-card:hover {
    border-top-color: #9da3a8;
    border-bottom-color: #9da3a8;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    z-index: 2;
  }

  .product-card__status-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }

  .product-card__status-dot--free {
    background-color: #d9e757;
  }

  .product-card__status-dot--repair {
    background-color: #343a40;
  }

  .product-card__title {
    cursor: pointer;
    font-size: 0.95rem;
    line-height: 1.2;
    text-decoration-line: underline;
    text-decoration-color: #ced4da;
    text-underline-offset: 3px;
  }

  .product-card__sn {
    font-size: 0.8rem;
  }

  .product-card__status-text {
    margin-right: 140px;
  }

  .product-card__status-text--free {
    color: #d9e757;
  }

  .product-card__status-text--repair {
    color: #343a40;
  }

  .product-card__actions:hover i {
    color: #dc3545 !important;
    transition: all 0.2s ease;
  }
</style>