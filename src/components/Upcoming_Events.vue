<template>
  <div class="p-6 rounded-2xl border border-white/10 ambient-blur">
    <h3 class="text-xl font-semibold mb-4">Upcoming Events</h3>
    <div class="space-y-3">
      <div
        v-for="e in events"
        :key="e.id"
        class="p-4 rounded-xl border border-white/6 flex justify-between items-center"
      >
        <div>
          <div class="font-semibold">{{ e.title }}</div>
          <div class="text-sm text-white/70">{{ e.date }}</div>
        </div>
        <div class="text-sm font-semibold text-amber">{{ e.time }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  events: {
    type: Array,
    default: () => [],
  },
})
</script>
