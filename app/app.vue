<script setup lang="ts">
const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div>
    <ToastBanner />
    <SiteHeader />
    <NuxtPage />
    <SiteFooter />
  </div>
</template>
