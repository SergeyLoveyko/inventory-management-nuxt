<script setup lang="ts">
import { formatDateFull, formatDateShort, formatPrice } from '@/utils/formatters'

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
  order: Order,
  isActive: boolean,
  isSelected: boolean
}>();

const emit = defineEmits<{
  (e: 'open-details'): void
  (e: 'delete-request', order: Order): void
}>();
</script>

<template>
  <article 
    class="order-card d-flex align-items-center p-3 mb-2 bg-white border rounded position-relative"
    :class="{
      'order-card--active': isActive,
      'shadow-sm': !isSelected,
      'order-card--selected': isSelected
    }"
  >
    <div  v-if="!isActive" class="order-card__title text-truncate me-3 col-6">
      {{ order.title }}
    </div>

    <div 
      class="d-flex align-items-center pe-4"
      :class="isActive ? 'w-100 justify-content-start ms-4' : 'col-6 justify-content-between'"
    >
      <div 
        class="order-card__products d-flex align-items-center"
        :class="isActive ? 'me-5' : 'me-0'"
      >
        <button 
          class="order-card__icon-btn btn btn-light rounded-circle me-3 border shadow-sm bg-white"
          @click.stop="emit('open-details')"
        >
          <i class="bi bi-list-ul text-secondary"></i>
        </button>
        <div class="d-flex flex-column align-items-start">
          <span class="order-card__products-count d-block fw-bold h5 mb-0">{{ order.productsCount }}</span>
          <span class="text-muted small">{{ $t('product_count') }}</span>
        </div>
      </div>

      <div 
        class="order-card__unit position-relative d-flex flex-column "
        :class="isActive ? 'align-items-start' : 'align-items-center'"
      >
        <span class="order-card__label position-absolute">{{ formatDateShort(order.dateShort) }}</span>
        <span class="order-card__value">{{ formatDateFull(order.dateFull) }}</span>
      </div>

      <div 
        v-if="!isActive" 
        class="order-card__unit position-relative d-flex flex-column align-items-start"
      >
        <span class="order-card__label position-absolute">
          {{ formatPrice(order.priceUSD) }} <small class="text-muted">$</small>
        </span>
        <span class="order-card__value">
          {{ formatPrice(order.priceUAH) }} <small class="text-muted">UAH</small>
        </span>
      </div>
      <div v-if="!isActive" class="order-card__actions">
        <button 
          class="btn text-secondary hover-danger p-0"
          @click.stop="$emit('delete-request', order)"
        >
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
    
    <div v-if="isSelected" class="order-card__arrow">
      <i class="bi bi-chevron-right text-white"></i>
    </div>
  </article>
</template>

<style scoped>
  .order-card--selected,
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

  .order-card__arrow {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 35px;
    background-color: #ced4da;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>