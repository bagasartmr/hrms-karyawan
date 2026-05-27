import { defineStore } from 'pinia'
import { ref } from 'vue'

// Data user sementara (nanti diganti API Cloudflare)
const USERS = [
  { id: 'u1', name: 'Super Admin', email: 'superadmin@hrms.com', password: 'superadmin123', role: 'SUPERADMIN' },
  { id: 'u2', name: 'Admin HR',   email: 'admin@hrms.com',       password: 'admin123',      role: 'ADMIN_HR' },
  { id: 'u3', name: 'Owner',      email: 'owner@hrms.com',       password: 'owner123',      role: 'OWNER' },
]

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('hrms_user') || 'null'))

  function login(email, password) {
    const found = USERS.find(u => u.email === email && u.password === password)
    if (found) {
      user.value = found
      localStorage.setItem('hrms_user', JSON.stringify(found))
      return { success: true }
    }
    return { success: false }
  }

  function logout() {
    user.value = null
    localStorage.removeItem('hrms_user')
  }

function updateName(name) {
    if (user.value) {
      user.value.name = name
      localStorage.setItem('hrms_user', JSON.stringify(user.value))
    }
  }

  function updatePassword(password) {
    if (user.value) {
      user.value.password = password
      localStorage.setItem('hrms_user', JSON.stringify(user.value))
    }
  }

  return { user, login, logout, updateName, updatePassword }
})