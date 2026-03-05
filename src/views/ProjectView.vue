<script setup lang="ts">
import ModalCard from '@/components/ModalCard.vue'
import { ref } from 'vue'

const showModal = ref(false)

const handleSuccess = () => {
  showModal.value = false
  console.log('Refresh data tabel...')
}

const headerItems = ['Nama', 'Deskripsi', 'Status', 'Task', 'Dibuat', 'Aksi']
</script>

<template>
  <div class="flex justify-between align-top">
    <h2 class="text-4xl font-bold">Project</h2>
    <button
      @click="showModal = true"
      class="bg-blue-500 py-2 px-4 rounded-xl text-white font-bold tracking-wide cursor-pointer"
    >
      +Tambah Project
    </button>
  </div>
  <h3 class="text-2xl text-slate-500 my-4">Kelola semua project</h3>
  <div class="w-1/2 flex gap-2 mb-4 items-center">
    <div class="w-full bg-white rounded-sm p-[6px]">
      <span class="ml-4">Cari Project...</span>
    </div>
    <div class="w-1/2">
      <select
        class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
      >
        <option value="Semua Status">Semua Status</option>
        <option value="Active">Active</option>
        <option value="Pending">Pending</option>
        <option value="Closed">Closed</option>
      </select>
    </div>
  </div>
  <table class="w-full bg-white px-5 rounded-sm py-15">
    <th v-for="(header, index) in headerItems" :key="index">{{ header }}</th>
  </table>
  <ModalCard :is-open="showModal" @close="showModal = false" @success="handleSuccess" />
</template>
