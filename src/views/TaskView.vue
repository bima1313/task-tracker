<script setup lang="ts">
const headerItems = ['Judul Task', 'Project', 'Kategori', 'Due Date', 'Aksi']
</script>

<template>
  <div class="flex justify-between align-top">
    <h2 class="text-4xl font-bold">Task</h2>
    <button
      class="bg-blue-500 py-2 px-4 rounded-xl text-white font-bold tracking-wide cursor-pointer"
    >
      +Tambah Task
    </button>
  </div>
  <h3 class="text-2xl text-slate-500 my-4">Semua task lintas project</h3>
  <div class="w-full flex justify-between gap-2 mb-4">
    <div class="w-full bg-white rounded-sm p-[6px] items-center">
      <span class="ml-4">Cari Task...</span>
    </div>
    <div class="w-1/2">
      <select
        class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
      >
        <option value="Semua Kategori">Semua Kategori</option>
        <option value="Todo">Todo</option>
        <option value="InProgress">InProgress</option>
        <option value="Testing">Testing</option>
        <option value="Done">Done</option>
        <option value="Pending">Pending</option>
      </select>
    </div>
    <div class="w-1/2">
      <select
        class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
      >
        <option value="Semua Project">Semua Project</option>
        <option value="Aplikasi Mobile">Aplikasi Mobile</option>
        <option value="Backend Service">Backend Service</option>
        <option value="Website E-Commerce">Website E-Commerce</option>
      </select>
    </div>
  </div>
  <table class="w-full bg-white px-5 rounded-sm py-15">
    <th v-for="(header, index) in headerItems" :key="index">{{ header }}</th>
  </table>
</template>
