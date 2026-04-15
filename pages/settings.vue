<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useInventoryStore } from '@/stores/useInventory';
const store = useInventoryStore();
const router = useRouter();

const modalPos = ref('clipped ');

onMounted(() => {
  const saved = localStorage.getItem('modal_pos_style');
  if (saved) {
    modalPos.value = saved
  } else {
    localStorage.setItem('modal_pos_style', 'clipped ')
  }
});

watch(modalPos, (newVal) => {
  localStorage.setItem('modal_pos_style', newVal)
})


const isRestoring = ref(false);
const handleRestore = async () => {
  isRestoring.value = true
  const success = await store.restoreAllOrder();
  if (success) {
    router.push('/orders');
  }
  isRestoring.value = false
}
</script>

<template>
  <div class="settings">
    <h2 class="fw-bold mb-5">{{ $t('settings_title') }}</h2>

    <div class="row">
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm p-4">
          <h5 class="fw-bold mb-3">{{ $t('data_management') }}</h5>
          <p class="text-muted small">
            {{ $t('restore_description') }}
          </p>
          <button
            class="btn btn-outline-success w-100 py-2 fw-bold"
            :disabled="isRestoring || store.isLoading"
            @click="handleRestore"
          >
            <span v-if="isRestoring" class="sprinner-border spinner-border-sm me-2"></span>
            {{  isRestoring ? $t('restoring') : $t('restore_btn') }}
          </button>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card shadow-sm p-4">
          <h5 class="fw-bold">{{ $t('modal_style_title') }}</h5>
          <div class="form-check mb-2">
            <input v-model="modalPos" class="form-check-input" type="radio" value="fullscreen" id="pos1">
            <label class="form-check-label" for="pos1">{{ $t('pos_fullscreen') }}</label>
          </div>
          
          <div class="form-check mb-2">
            <input v-model="modalPos" class="form-check-input" type="radio" value="absolute" id="pos2">
            <label class="form-check-label" for="pos2">{{ $t('pos_absolute') }}</label>
          </div>
          
          <div class="form-check">
            <input v-model="modalPos" class="form-check-input" type="radio" value="clipped" id="pos3">
            <label class="form-check-label" for="pos3">{{ $t('pos_clipped') }}</label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .settings {
    padding: 70px 70px 20px 130px;
  }

  .card {
    border: 1px solid #ecedee;
  }
</style>