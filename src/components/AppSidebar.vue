<template>
  <div class="w-56 min-h-screen bg-white border-r border-gray-100 flex flex-col">

    <!-- Logo -->
    <div class="px-4 py-4 border-b border-gray-100">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span class="text-white text-sm font-bold">H</span>
        </div>
        <div>
          <p class="font-semibold text-gray-800 text-sm leading-tight">HRMS</p>
          <p class="text-xs text-gray-400">Management System</p>
        </div>
      </div>
    </div>

    <!-- Menu -->
    <nav class="flex-1 px-2 py-3 space-y-0.5">
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors"
        :class="isActive(item.path)
          ? 'bg-blue-50 text-blue-600 font-medium'
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'"
      >
        <span class="text-base">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- User info + Logout -->
    <div class="px-3 py-3 border-t border-gray-100">
      <div class="flex items-center gap-2 mb-2 px-1">
        <div class="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-">
          <span class="text-blue-600 text-xs font-semibold">{{ initials }}</span>
        </div>
        <div class="min-w-0">
          <p class="text-xs font-medium text-gray-700 truncate">{{ auth.user?.name }}</p>
          <p class="text-xs text-gray-400">{{ roleName }}</p>
        </div>
      </div>
      <button
        @click="handleLogout"
        class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
      >
        <span>🚪</span>
        <span>Logout</span>
      </button>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const allMenuItems = [
  { path: '/dashboard',  icon: '📊', label: 'Dashboard',       roles: ['SUPERADMIN','ADMIN_HR','OWNER'] },
  { path: '/employees',  icon: '👥', label: 'Karyawan',         roles: ['SUPERADMIN','ADMIN_HR','OWNER'] },
  { path: '/attendance', icon: '📅', label: 'Absensi',          roles: ['SUPERADMIN','ADMIN_HR','OWNER'] },
  { path: '/roles',      icon: '🔐', label: 'Role Management',  roles: ['SUPERADMIN'] },
  { path: '/profile',    icon: '👤', label: 'Profil',           roles: ['SUPERADMIN','ADMIN_HR','OWNER'] },
]

const menuItems = computed(() =>
  allMenuItems.filter(item => item.roles.includes(auth.user?.role))
)

const isActive = (path) => route.path === path

const initials = computed(() =>
  auth.user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
)

const roleName = computed(() => {
  const map = { SUPERADMIN: 'Superadmin', ADMIN_HR: 'Admin HR', OWNER: 'Owner' }
  return map[auth.user?.role] || ''
})

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>