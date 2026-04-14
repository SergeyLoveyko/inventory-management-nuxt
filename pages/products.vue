<script setup lang="ts">
import  { useInventoryStore } from '@/stores/useInventory'
import { ref, computed } from 'vue'

const store = useInventoryStore();

const selectedType = ref('Все');
const searchSpec = ref('Все');

const productTypes = computed(() => {
  const types = store.products.map(p => p.type)
  return ['Все', ...new Set(types)]
})

const specificationTypes = computed(() => {
  const specs = store.products.map(p => p.specification).filter(Boolean)
  return ['Все', ...new Set(specs)]
})

const filteredProducts = computed(() => {
  if (!store.products) return [];

  return store.products.filter(p => {
    const matchesType = selectedType.value === 'Все' || p.type === selectedType.value;
    const matchesSpec = searchSpec.value === 'Все' || p.specification == searchSpec.value;

    return matchesType && matchesSpec;
  })
})
</script>

<template>
  <div class="products">
    <header class="header d-flex align-items-center mb-5">
      <h2 class="fw-bold mb-0 me-5">Продукты / {{ filteredProducts.length }}</h2>

      <div class="header__search d-flex align-items-center p-2 me-4">
        <label class="me-3 texxt-muted small fw-bold">Тип:</label>
        <select v-model="selectedType" class="form-select form-select-sm bg-white border-1 fw-bold">
          <option v-for="type in productTypes" :key="type" :value="type">
            {{ type }}
          </option>
        </select>
      </div>

      <div class="header__search d-flex align-items-center  p-2">
        <label class="me-3 text-muted small fw-bold">Спецификация:</label>
        <select v-model="searchSpec" class="form-select form-select-sm bg-white border-1 fw-bold">
          <option v-for="spec in specificationTypes" :key="spec" :value="spec">
            {{ spec }}
          </option>
        </select>
      </div>
    </header>

    <div class="products__container">
      <ProductCard 
        v-for="product in filteredProducts"
        :key="product.id"
        :product="{
          ...product,
          orderTitle: store.orders.find(o => o.id === product.order)?.title || '---',
          orderDateFull: store.orders.find(o => o.id === product.order)?.dateFull || '---',
          orderDateShort: store.orders.find(o => o.id === product.order)?.dateShort || '---'
        }"
        :is-full-view="true"
      />

      <div 
        v-if="filteredProducts.length === 0" 
        class="text-center text-muted p-5"
      >
        Продуктов данного типа не найдено
      </div>
    </div>
  </div>
</template>

<style scoped>
  .products {
    padding: 70px 70px 20px 130px;
    min-height: 100%;
    background-color: #f0f3f5;
  }

  .header__search select {
    width: 300px;
  }

  .products__container {
    overflow-x: auto;
  }
</style>