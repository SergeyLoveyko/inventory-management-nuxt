<script setup lang="ts">
import { formatDateFull, formatDateShort, formatPrice } from '@/utils/formatters';
const { locale } = useI18n();

interface Product {
  id: number;
  title: string;
  serialNumber: string;
  status: string;
  type: string;
  groupTitle?: string,
  userName?: string,
  isNew?: number;
  guarantee?: { 
    start: string,
    end: string
  };
  price?: {
    value: number,
    symbol: string
  }[];
  orderTitle?: string;
  orderDateFull?: string;
  orderDateShort?: string;
}

defineProps<{
  product: Product,
  isFullView?: boolean
}>();
</script>

<template>
  <div 
    class="product-card d-flex align-items-center bg-white border-top pe-4"
    :class="{ 'product-card_full ps-4 py-0 flexShrink: 0': isFullView, 'border-top py-2': !isFullView}"
    :style="{ height: isFullView ?  '70px' : 'auto' }"
    >
    <div 
      class="product-card__status-dot ms-2 me-4"
      :class="`product-card__status-dot--${product.status}`"
    >
    </div>

    <div class="product-card__icon me-4">
      <i class="bi bi-display fs-4 text-secondary"></i>
    </div>

    <div 
      class="product-card__info d-flex flex-column"
      :class="{ 'me-4 flexShrink: 0': isFullView, 'flex-grow-1': !isFullView}"
      :style="{ width: isFullView ? '450px' : 'auto' }"
    >
      <span class="product-card__title fw-bold text-secondary">{{ product.title }}</span>
      <span class="product-card__sn text-muted small">{{ product.serialNumber }}</span>
    </div>

    <div 
      class="product-card__status-text" 
      :style="{ minWidth: isFullView ? '140px' : '240px' }"
      >
      <!-- :style="{ marginRight: isFullView ? '0px' : '140px' }" -->
      <!-- <span :class="`product-card__status-text--${product.status}`"> -->
      <span 
        :class="`product-card__status-text--${product.status}`"
        >
        <!-- :style="{ marginRight: isFullView ? '30px' : '140px' }" -->
        {{ product.status === 'free' ? $t('status_free') : $t('status_repair') }}
      </span>
    </div>

    <div v-if="isFullView" class="d-flex align-items-center">
      <div class="product-card__guarantee d-flex">
        <div class="product-card__guarantee-text d-flex flex-column me-2 text-start">
          <span class="text-muted small">{{ $t('date_from') }}</span>
          <span class="text-muted small">{{ $t('date_to') }}</span>
        </div>
        <div class="product-card__guarantee-date d-flex flex-column me-4 text-start fw-bold">
          <span class="text-muted small">{{ formatDateFull(product.guarantee?.start, locale) }}</span>
          <span class="text-muted small">{{ formatDateFull(product.guarantee?.end, locale) }}</span>
        </div>
      </div>

      <div class="product-card__condition me-4 text-center">
        {{ product.isNew ? $t('new') : $t('used') }}
      </div>

      <div class="product-card_price position-relative d-flex flex-column m-4">
        <span class="product-card_price-label text-muted small position-absolute"> 
          {{ formatPrice(product.price?.find(p => p.symbol === 'USD')?.value) }}
          <small class="text-muted">$</small>
        </span>
        <span class="product-card_price-value fw-bold">
          {{ formatPrice(product.price?.find(p => p.symbol === 'UAH')?.value) }}
          <small class="text-muted">UAH</small>
        </span>
      </div>

      <div class="product-card__order-group me-4 text-secondary">
        {{ product.groupTitle || '---' }}
      </div>

      <div class="product-card__order-name me-4 text-secondary">
        {{ product.userName || '---' }}
      </div>

      <div class="product-card__order-name me-4 text-secondary">
        {{ product.orderTitle || '---' }}
      </div>

      <div 
        class="product-card__unit position-relative d-flex flex-column align-items-center"
        >
        <span class="product-card__label position-absolute">{{ formatDateShort(product.orderDateShort) }}</span>
        <span class="product-card__value">{{ formatDateFull(product.orderDateFull, locale) }}</span>
      </div>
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

  .product-card_full {
    min-width: 2530px;
    margin-bottom: 10px;
    border: 1px solid #dee2e6 !important;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
    padding: 15px 20px;
  }

  .product-card_full:hover {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-1px);
    z-index: 10;
  }

  .product-card__status-dot {
    flex-shrink: 0;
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
    /* margin-right: 140px; */
  }

  .product-card__status-text--free {
    color: #d9e757;
  }

  .product-card__status-text--repair {
    color: #343a40;
  }

  .product-card__guarantee {
    flex-shrink: 0;
    width: 190px;
  }

  .product-card__condition {
    flex-shrink: 0;
    width: 80px;
  }

  .product-card_price{
    flex-shrink: 0;
    width: 120px;
  }

  .product-card_price-label {
    top: -14px;
    font-size: 0.7rem;
    color: #9da4aa;
  }

  .product-card_price-value {
    font-size: 0.95rem;
    color: #6f7172;
  }

  .product-card__order-group,
  .product-card__order-name {
    width: 350px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .product-card__unit {
    width: 120px;
    margin-right: 40px;
  }

  .product-card__label {
    top: -14px;
    font-size: 0.7rem;
    color: #9da4aa;
  }

  .product-card__value {
    font-size: 0.95rem;
    color: #6f7172;
  }

  .product-card__actions:hover i {
    color: #dc3545 !important;
    transition: all 0.2s ease;
  }
</style>