<script setup lang="ts">
import SideBar from '@/components/SideBar.vue'
</script>

<template>
  <div class="w-full flex">
    <SideBar />
    <main class="w-full h-screen p-8 bg-slate-300">
      <RouterView />
    </main>
  </div>
</template>
