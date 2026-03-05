<script setup lang="ts">
import axios from 'axios'
import { reactive, ref } from 'vue'

defineProps<{ isOpen: boolean }>()
const emit = defineEmits(['close', 'success'])

const isLoading = ref(false)
const form = reactive({
  name: '',
  description: '',
  status: 'Active',
})

const handleSubmit = async () => {
  isLoading.value = true
  try {
    const data = await axios.post('/localhost:8080/projects', form)

    console.log('Data Terkirim:')
    emit('success')
    resetForm()
  } catch {
    alert('Gagal menyimpan data')
  } finally {
    isLoading.value = false
  }
}

const resetForm = () => {
  form.name = ''
  form.description = ''
  form.status = 'Active'
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
  >
    <div
      class="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200"
    >
      <div class="flex items-center justify-between p-6">
        <h3 class="text-lg font-bold text-gray-800">Tambah Project Baru</h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 font-bold text-xl">
          &times;
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-1">Nama Project</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Masukkan nama project"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-700 mb-1">Deskripsi</label>
          <textarea
            v-model="form.description"
            placeholder="Deskripsi project..."
            rows="3"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-700 mb-1">Status</label>
          <select
            v-model="form.status"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div class="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="px-5 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="isLoading"
            class="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition disabled:bg-blue-300 cursor-pointer"
          >
            {{ isLoading ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
