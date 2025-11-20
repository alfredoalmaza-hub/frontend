<template>
  <div class="bg-white bg-opacity-10 rounded-lg p-4 text-center shadow">
    <div class="text-lg font-semibold mb-2">{{ title }}</div>
    <div class="text-3xl font-bold">{{ value }}</div>
  </div>
</template>
<script setup>
defineProps({
  title: String,
  value: [String, Number],
})
</script>
