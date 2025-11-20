<template>
  <nav class="w-full bg-deep px-6 py-3 shadow-md fixed top-0 left-0 z-30">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-3">
        <img src="/favicon.ico" alt="logo" class="w-10 h-10 rounded-full" />
        <div class="text-white">
          <div class="font-semibold">Altar Server</div>
          <div class="text-sm opacity-80">Attendance</div>
        </div>
      </div>

      <div class="flex items-center gap-6">
        <button class="px-4 py-2 rounded-full bg-amber text-deep font-semibold">Dashboard</button>
        <a class="text-white/80 hover:underline">Attendance</a>
        <a class="text-white/80 hover:underline">Recruitment</a>
        <button class="flex items-center gap-2 text-white/90">
          <span class="hidden md:inline">Logout</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup></script>

<style scoped>
.bg-deep {
  background: rgba(44, 18, 120, 0.95);
}
.bg-deep .text-deep {
  color: #2c1278;
}
.bg-amber {
  background: #f5aa2b;
}
.ambient-blur {
  backdrop-filter: blur(6px);
}
</style>
