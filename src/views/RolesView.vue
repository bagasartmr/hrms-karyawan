<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Role Management</h1>
        <p class="page-subtitle">Kelola akses dan permission pengguna</p>
      </div>
      <button @click="openTambah" class="btn btn-primary">+ Tambah User</button>
    </div>

    <!-- List User -->
    <div class="space-y-3">
      <div v-for="u in userStore.users" :key="u.id" class="card p-4">
        <div class="flex items-start justify-between gap-4">

          <!-- Info user -->
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
              <span class="text-blue-600 text-sm font-semibold">{{ initials(u.name) }}</span>
            </div>
            <div>
              <p class="font-medium text-gray-800 text-sm">{{ u.name }}</p>
              <p class="text-xs text-gray-400">{{ u.email }}</p>
            </div>
          </div>

          <!-- Role + tombol -->
          <div class="flex items-center gap-2">
            <select
              :value="u.role"
              @change="ubahRole(u.id, $event.target.value)"
              class="form-input text-xs"
              style="width:140px"
            >
              <option value="SUPERADMIN">Superadmin</option>
              <option value="ADMIN_HR">Admin HR</option>
              <option value="OWNER">Owner</option>
            </select>
            <button
              v-if="u.id !== auth.user?.id"
              @click="togglePermisi(u.id)"
              class="btn btn-secondary text-xs py-1"
            >⚙ Permisi</button>
            <button
              v-if="u.id !== auth.user?.id"
              @click="confirmHapus(u)"
              class="btn btn-danger text-xs py-1"
            >Hapus</button>
          </div>
        </div>

        <!-- Panel Permisi -->
        <div v-if="showPermisi === u.id" class="mt-4 pt-4 border-t border-gray-100">
          <p class="text-xs font-medium text-gray-500 mb-3">Custom Permission</p>
          <div class="grid grid-cols-2 gap-2">
            <label
              v-for="p in daftarPermisi" :key="p.key"
              class="flex items-center gap-2 text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                :checked="u.permissions?.[p.key]"
                @change="ubahPermisi(u.id, p.key, $event.target.checked)"
                class="rounded"
              />
              <span class="text-gray-600">{{ p.label }}</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Tambah User -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-box" style="max-width:400px">
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-semibold text-gray-800">Tambah User Baru</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">✕</button>
        </div>
        <div class="space-y-3">
          <div>
            <label class="form-label">Nama Lengkap</label>
            <input v-model="form.name" placeholder="Nama lengkap" class="form-input" />
          </div>
          <div>
            <label class="form-label">Email</label>
            <input v-model="form.email" type="email" placeholder="email@perusahaan.com" class="form-input" />
          </div>
          <div>
            <label class="form-label">Password</label>
            <input v-model="form.password" type="password" placeholder="Password" class="form-input" />
          </div>
          <div>
            <label class="form-label">Role</label>
            <select v-model="form.role" class="form-input">
              <option value="SUPERADMIN">Superadmin</option>
              <option value="ADMIN_HR">Admin HR</option>
              <option value="OWNER">Owner</option>
            </select>
          </div>
        </div>
        <div class="flex gap-2 justify-end mt-5">
          <button @click="showModal = false" class="btn btn-secondary">Batal</button>
          <button @click="simpanUser" class="btn btn-primary">Buat User</button>
        </div>
      </div>
    </div>

    <!-- Modal Konfirmasi Hapus -->
    <div v-if="showHapus" class="modal-backdrop">
      <div class="modal-box" style="max-width:360px">
        <h2 class="font-semibold text-gray-800 mb-2">Hapus User?</h2>
        <p class="text-sm text-gray-400 mb-5">
          Yakin ingin menghapus
          <span class="font-medium text-gray-700">{{ hapusTarget?.name }}</span>?
        </p>
        <div class="flex gap-2 justify-end">
          <button @click="showHapus = false" class="btn btn-secondary">Batal</button>
          <button @click="hapusUser" class="btn btn-danger">Hapus</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'

const auth = useAuthStore()
const userStore = useUserStore()

const daftarPermisi = [
  { key: 'viewEmployees',    label: 'Lihat Karyawan' },
  { key: 'editEmployees',    label: 'Tambah / Edit Karyawan' },
  { key: 'deleteEmployees',  label: 'Hapus Karyawan' },
  { key: 'viewAttendance',   label: 'Lihat Absensi' },
  { key: 'manageAttendance', label: 'Kelola Absensi' },
  { key: 'exportData',       label: 'Export Data' },
]

const initials = (name) =>
  name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()

// Panel permisi
const showPermisi = ref(null)
const togglePermisi = (id) => {
  showPermisi.value = showPermisi.value === id ? null : id
}

// Ubah role
const ubahRole = (id, role) => userStore.updateRole(id, role)

// Ubah permisi
const ubahPermisi = (id, key, val) => userStore.updatePermission(id, key, val)

// Modal tambah
const showModal = ref(false)
const form = reactive({ name: '', email: '', password: '', role: 'ADMIN_HR' })

const openTambah = () => {
  Object.assign(form, { name: '', email: '', password: '', role: 'ADMIN_HR' })
  showModal.value = true
}

const simpanUser = () => {
  if (!form.name || !form.email || !form.password) return alert('Lengkapi semua field!')
  userStore.tambahUser({ ...form })
  showModal.value = false
}

// Hapus user
const showHapus = ref(false)
const hapusTarget = ref(null)
const confirmHapus = (u) => { hapusTarget.value = u; showHapus.value = true }
const hapusUser = () => {
  userStore.hapusUser(hapusTarget.value.id)
  showHapus.value = false
}
</script>