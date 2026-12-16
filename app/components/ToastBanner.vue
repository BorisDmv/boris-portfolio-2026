<script setup lang="ts">
const { toastMessage, toastVisible } = useClipboardToast()
</script>

<template>
  <div
    id="toast"
    class="toast"
    :class="{ show: toastVisible }"
    role="status"
    aria-live="polite"
  >
    <span class="status-dot" aria-hidden="true" />
    <span>{{ toastMessage }}</span>
  </div>
</template>
