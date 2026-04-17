<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { io, type Socket } from 'socket.io-client'
import { formatDateHeader } from '@/utils/formatters';
import { format } from 'date-fns';
import { ru, enUS } from 'date-fns/locale';

const now = ref(new Date());
const activeSession = ref(0);
let socket: Socket | null = null;

const { locale, setLocale } = useI18n()

const currentDay = computed(() => {
  const dateLocale = locale.value === 'ru' ? ru : enUS;
  const day = format(now.value, 'EEEE', { locale: dateLocale });
  return day.charAt(0).toUpperCase() + day.slice(1);
});

const currentDate = computed(() => formatDateHeader(now.value.toISOString(), locale.value));

const currentTime = computed(() => format(now.value, 'HH:mm'));

let timer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 1000);

  const startFakeSockets = () => {
    activeSession.value = Math.floor(Math.random() * 10) + 5;

    const sessionTimer = setInterval(() => {
      const change = Math.random() > 0.5 ? 1 : -1;
      activeSession.value = Math.max(1, activeSession.value + change);
    }, 5000);

    onUnmounted(() => clearInterval(sessionTimer));
  }

  startFakeSockets();

  const socketUrl = 'https://your-socket-server-url.com';
  if (socketUrl !== 'https://your-socket-server-url.com') {
    socket = io(socketUrl);
    socket.on('sessionUpdate', (count: number) => {
      activeSession.value = count;
    });
  }
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
  if (socket) socket.disconnect();
});

</script>

<template>
  <div class="container-header d-flex justify-content-between align-item-center w-100 h-100">
    <div class="left-container d-flex">
      <div class="logo-section d-flex align-items-center">
        <img src="/logo.png" alt="Logo" class="me-2">
        <span class="text-success text-uppercase h5 mb-0">Inventory</span> 
      </div>
  
      <div class="d-flex align-items-center search-area px-4">
        <input type="text" class="form-control" :placeholder="$t('search')">
      </div>
    </div>

    <div class="d-flex align-items-center">
      <div class="session-block d-flex align-items-center me-5 text-secondary">
        <i class="bi bi-people-fill text-success me-2 fs-5"></i>
        <div class="d-flex flex-column align-items-start lh-1">
          <span class="fw-bold">{{ activeSession }}</span>
          <small class="text-muted" style="font-size: 0.65rem;">{{ $t('sessions') }}</small>
        </div>
      </div>

      <button class="me-5 bg-white border rounded" @click="setLocale(locale === 'ru' ? 'en' : 'ru')">
        {{ locale === 'ru' ? 'EN' : 'RU'}}
      </button>

      <div class="date-tami text-end">
        <div class="day-of-week text-start lh-1">{{ currentDay }}</div>
        <div class="d-flex align-items-center">
          <span class="me-4">{{ currentDate }}</span>
          <i class="bi bi-clock text-success me-2"></i>
          <span>{{ currentTime }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .container-header {
    padding: 0 100px 0 200px;
  }

  .logo-section {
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