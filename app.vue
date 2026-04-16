<script setup>
const { locale } = useI18n()

watch(locale, (newVal) => {
  localStorage.setItem('user-lang', newVal)
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
