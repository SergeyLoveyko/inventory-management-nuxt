<script setup lang="ts">
// Автоматический редирект на страницу Приходов
definePageMeta({
  middleware: () => navigateTo('/orders')
})
</script>

<template>
  <div class="my-5 mx-5">
    <h2>Hello my friends</h2>

  </div>
</template>