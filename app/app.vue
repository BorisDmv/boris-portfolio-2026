<script setup lang="ts">
const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div id="top">
    <ToastBanner />
    <SiteHeader />
    <NuxtPage />
    <SiteFooter />
  </div>
</template>
