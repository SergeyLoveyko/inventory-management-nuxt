<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{
  show: boolean;
  title?: string;
  subTitle?: string;
  type?: string;
}>();

const emit = defineEmits(['close', 'confirm']);
const posStyle = ref('clipped ');

const updatePos = () => {
  posStyle.value = localStorage.getItem('modal_pos_style') || 'clipped ';
};

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.show) {
    emit('close');
  }
};

onMounted(() => {
  updatePos();
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && props.show) emit('close');
  });
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});

watch(() => props.show, (newVal) => {
  if (newVal) updatePos();
});
</script>

<template>
  <Transition name="fade-scale">
    <div 
      v-if="show" 
      class="modal-overlay d-flex align-items-center justify-content-center"
      :class="`overlay--${posStyle}`"
      @click.self="emit('close')"
    >
      <div class="modal-card bg-white shadow-lg position-relative rounded w-100">
        <button 
          class="modal-card__close shadow-sm"
          @click="emit('close')"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="p-0">
          <div class="modal-card__top ps-5 pe-5">
            <h5 class="fw-bold mb-4 pe-3">
              {{ $t('delete_q') }} {{ type === 'order' ? `${$t('delete_type_ord')}` : `${$t('delete_type_prod')}` }} ?
              <!-- {{ $t('delete_q') }} {{ type === 'order' ? 'приход' : 'продукт' }} ? -->
            </h5>
            <div 
            class="d-flex align-items-center py-3"
            :class="{ 'justify-content-between': type === 'order' }"
            >
              <div v-if="type !== 'order'" class="status-dot status-dot--free me-3"></div>
              <div v-if="type !== 'order'" class="me-3" >
                <i 
                  class="bi fs-4 text-secondary"
                  :class="type ==='order' ? 'bi-active' : 'bi-display'"
                  >
                </i>
              </div>

              <div class="modal-card__detail-title d-flex flex-column text-start me-5">
                <span class="fw-bold text-secondary text-decoration-underline lh-1 mb-1">
                  {{ title }}
                </span>
                <span v-if="type !== 'order'" class="text-muted small">{{ subTitle }}</span>
              </div>

              <div 
                v-if="type === 'order'"
                class="d-flex flex-column align-items-start"             
              >
                <span class="order-card__products-count d-block fw-bold h5 mb-0">
                  {{ subTitle?.split(' ')[0] }}
                </span>
                <span class="text-muted small">{{ $t('product') }}</span>
              </div>
            </div>
          </div>
          
          <div class="modal-card__footer d-flex justify-content-end align-items-center">
            <button 
              class="modal-card__close-btn btn border-0 text-white fw-bold me-4 text-uppercase small"
              @click="emit('close')"
            >
            {{ $t('cancel_btn') }}
            </button>

            <button class="modal-card__confirm-btn shadow text-uppercase" @click="emit('confirm')">
              <i class="bi bi-trash me-2"></i>
                {{ $t('delete_btn') }}
            </button>
          </div>
        </div>

      </div>
    </div>
  </Transition>
</template>

<style scoped>
  .modal-overlay {
    display: flex;
    align-items: center;
    justify-content: center;

    background-color: rgba(0, 0, 0, 0.4);
    z-index: 900;

    padding-top: var(--header-height, 70px); 
    padding-left: var(--sidebar-width, 200px);

  }

  .overlay--fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .overlay--absolute {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .overlay--clipped {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    padding-top: var(--header-height, 70px); 
    padding-left: var(--sidebar-width, 200px);
    clip-path: inset(var(--header-height, 70px) 0 0 var(--sidebar-width, 200px));
  }

  .modal-card {
    width: 100%;
    max-width: 800px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    margin: 0 20px;
  }

  .modal-card__top {
    padding-top: 30px;
  }

  .modal-card__order-title {
    font-size: 1.1rem;
  }

  .modal-card__footer {
    padding: 30px 30px 40px 20px;
    background-color: #7fd439;
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
  }

  .modal-card__close-btn {
    font-size: 0.85rem;
    letter-spacing: 2px;
  }

  .modal-card__close-btn:hover {
    color: #2e2c2c !important;
  }

  .modal-card__confirm-btn {
    display: flex;
    align-items: center;
    background: white;
    color: #e92b24;
    border: none;
    border-radius: 25px;
    padding: 15px 40px;
    font-size: 0.85rem;
    font-weight: bold;
    letter-spacing: 2px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    transition: all 0.2s ease;
  }

  .modal-card__confirm-btn:hover {
    color: #2e2c2c;
    background: rgb(250, 248, 248);
  }

  .status-dot--free {
    width: 10px;
    height: 10px;
    background-color: #8bc34a;
    border-radius: 50%;
  }

  .modal-card__close {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    top: -20px;
    right: -20px;
    width: 40px;
    height: 40px;
    background: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .modal-card__close:hover {
    background: rgb(241, 241, 241);
  }

  .fade-scale-enter-active,
  .fade-scale-leave-active {
    transition: all 0.3s ease;
  }

  .fade-scale-enter-from,
  .fade-scale-leave-to {
    opacity: 0;
  }

  .fade-scale-enter-from .modal-card {
    transform: scale(0.9) translateY(-20px);
  }

  .fade-scale-enter-to .modal-card {
    transform: scale(1) translateY(0);
  }

  .fade-scale-leave-to .modal-card {
    transform: scale(0.9);
  }

  .modal-card {
    transition: transform 0.3s ease;
  }
</style>