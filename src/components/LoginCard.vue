<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { z } from 'zod'

const router = useRouter()

const loginSchema = z.object({
  email: z
    .email({ message: 'Format email tidak valid' })
    .min(1, { message: 'Email tidak boleh kosong' }),
  password: z.string().min(8, { message: 'Password minimal 8 karakter' }),
})

type LoginForm = z.infer<typeof loginSchema>

const formData = reactive<LoginForm>({
  email: '',
  password: '',
})

const errors = reactive({
  email: '',
  password: '',
})

const handleLogin = () => {
  errors.email = ''
  errors.password = ''

  const validationResult = loginSchema.safeParse(formData)

  if (!validationResult.success) {
    validationResult.error.issues.forEach((issue) => {
      const fieldName = issue.path[0] as keyof typeof errors
      if (fieldName) {
        errors[fieldName] = issue.message
      }
    })
    return
  }

  router.push('/dashboard')
}
</script>

<template>
  <div class="w-1/2 p-6 bg-white rounded-2xl">
    <h1 class="text-black tracking-wider font-bold xl:text-2xl">
      Task<span class="text-blue-400">Tracker</span>
    </h1>
    <h2 class="text-slate-500">Masuk ke akun kamu</h2>
    <form @submit.prevent="handleLogin" class="pt-3">
      <div>
        <label for="email" class="block text-sm font-bold text-gray-700 mb-1.5"> Email </label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="admin@energeek.id"
          class="border block w-full rounded-sm border-slate-500 my-2"
        />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>

      <div class="mt-4">
        <label for="password" class="block text-sm font-bold text-gray-700 mb-1.5">
          Password
        </label>
        <input
          id="password"
          v-model="formData.password"
          type="password"
          placeholder="••••••••"
          class="border block w-full rounded-sm border-slate-500 my-2"
        />
        <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
      </div>

      <button
        type="submit"
        class="w-full mt-4 p-2 rounded-2xl bg-blue-500 text-white font-bold tracking-wider cursor-pointer hover:bg-blue-400"
      >
        Login
      </button>
    </form>
  </div>
</template>
