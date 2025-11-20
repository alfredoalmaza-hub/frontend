<template>
  <div class="bg-white bg-opacity-10 rounded-lg p-4 mb-4 flex items-center justify-between shadow">
    <div>
      <div class="font-bold">{{ event }}</div>
      <div class="text-sm">{{ date }}</div>
    </div>
    <div class="text-amber-400 font-semibold">{{ time }}</div>
  </div>
</template>
<script setup>
defineProps({
  event: String,
  date: String,
  time: String,
})
</script>
