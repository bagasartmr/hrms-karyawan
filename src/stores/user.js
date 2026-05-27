import { defineStore } from 'pinia'
import { ref } from 'vue'

const USERS = [
  {
    id: 'u1', name: 'Super Admin', email: 'superadmin@hrms.com',
    password: 'superadmin123', role: 'SUPERADMIN',
    permissions: { viewEmployees: true, editEmployees: true, deleteEmployees: true, viewAttendance: true, manageAttendance: true, exportData: true }
  },
  {
    id: 'u2', name: 'Admin HR', email: 'admin@hrms.com',
    password: 'admin123', role: 'ADMIN_HR',
    permissions: { viewEmployees: true, editEmployees: true, deleteEmployees: false, viewAttendance: true, manageAttendance: true, exportData: true }
  },
  {
    id: 'u3', name: 'Owner', email: 'owner@hrms.com',
    password: 'owner123', role: 'OWNER',
    permissions: { viewEmployees: true, editEmployees: false, deleteEmployees: false, viewAttendance: true, manageAttendance: false, exportData: false }
  },
]

export const useUserStore = defineStore('user', () => {
  const users = ref(USERS)

  const tambahUser = (data) => {
    const defaultPerms = {
      viewEmployees: true,
      editEmployees: data.role !== 'OWNER',
      deleteEmployees: data.role === 'SUPERADMIN',
      viewAttendance: true,
      manageAttendance: data.role !== 'OWNER',
      exportData: data.role !== 'OWNER',
    }
    users.value.push({ id: 'u' + Date.now(), ...data, permissions: defaultPerms })
  }

  const updateRole = (id, role) => {
    const idx = users.value.findIndex(u => u.id === id)
    if (idx !== -1) users.value[idx].role = role
  }

  const updatePermission = (id, key, val) => {
    const idx = users.value.findIndex(u => u.id === id)
    if (idx !== -1) users.value[idx].permissions[key] = val
  }

  const hapusUser = (id) => {
    users.value = users.value.filter(u => u.id !== id)
  }

  return { users, tambahUser, updateRole, updatePermission, hapusUser }
})