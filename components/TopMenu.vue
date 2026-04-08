<template>
  <div class="container-header d-flex justify-content-between aling-item-center w-100 h-100">
    <div class="left-container d-flex">
      <div class="logo-section d-flex align-items-center">
        <img src="/logo.png" alt="Logo" class="me-2">
        <span class="text-success text-uppercase h5 mb-0">Inventory</span> 
      </div>
  
      <div class="d-flex align-items-center search-area px-4">
        <input type="text" class="form-control" placeholder="Поиск">
      </div>
    </div>

    <div class="date-tami text-end">
      <div class="day-of-week text-start lh-1">{{ currentDay }}</div>
      <div class="d-flex aling-items-center">
        <span class="me-4">{{ currentDate }}</span>
        <i class="bi bi-clock text-success me-2"></i>
        <span>{{ currentTime }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const now = ref(new Date());
const capitelize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const currentDay = computed(() => capitelize(format(now.value, 'EEEE', { locale: ru })));
const currentDate = computed(() => {
  const dateStr = format(now.value, 'd MMM, yyyy', { locale: ru });
  return dateStr
    .replace('.', '')
    .split(' ')
    .map((word, i) => i === 1 ? capitelize(word) : word)
    .join(' ');
});
const currentTime = computed(() => format(now.value, 'HH:mm'));

let timer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 1000)
});

onUnmounted(() => {
  if (timer) {
    clearInterval(timer);
  }
});

</script>

<style scoped>
  .container-header {
    padding: 0 100px 0 200px;
  }

  .logo-section {
    /* width: var(--sidebar-width); */
    /* min-width: var(--sidebar-width); */
    margin-right: 120px;
  }

  .logo-section img {
    height: 40px
  }

  .logo-section span {
    letter-spacing: -0.05em;
  }

  .form-control {
    width: 400px;
    padding: 0.150rem .75rem;
    border: 1px solid #dae1ec;
    background-color: #f0f3f5;
  }

  .form-control::placeholder {
    font-weight: 500;
    color: #000;
  }
</style>