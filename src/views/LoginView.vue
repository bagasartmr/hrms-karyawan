<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 w-full max-w-sm">

      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
          <span class="text-white text-xl font-bold">H</span>
        </div>
        <h1 class="text-xl font-semibold text-gray-800">HRMS</h1>
        <p class="text-sm text-gray-400 mt-1">Human Resource Management</p>
      </div>

      <!-- Form -->
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-600 mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="email@perusahaan.com"
            class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-600 mb-1">Password</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            @keyup.enter="handleLogin"
            class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <!-- Error -->
        <p v-if="errorMsg" class="text-red-500 text-xs">{{ errorMsg }}</p>

        <!-- Button -->
        <button
          @click="handleLogin"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Masuk
        </button>
      </div>

      <!-- Demo accounts -->
      <div class="mt-6 pt-4 border-t border-gray-100">
        <p class="text-xs text-gray-400 font-medium mb-2">Akun demo:</p>
        <div class="space-y-1">
          <p class="text-xs text-gray-400">superadmin@hrms.com / superadmin123</p>
          <p class="text-xs text-gray-400">admin@hrms.com / admin123</p>
          <p class="text-xs text-gray-400">owner@hrms.com / owner123</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({ email: '', password: '' })
const errorMsg = ref('')

const handleLogin = () => {
  const result = authStore.login(form.email, form.password)
  if (result.success) {
    router.push('/dashboard')
  } else {
    errorMsg.value = 'Email atau password salah.'
  }
}
</script>