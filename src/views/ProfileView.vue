<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Profil</h1>
        <p class="page-subtitle">Pengaturan akun kamu</p>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">

      <!-- Info Akun -->
      <div class="card p-5">
        <h2 class="text-sm font-semibold text-gray-700 mb-4">Informasi Akun</h2>

        <!-- Avatar -->
        <div class="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
          <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <span class="text-blue-600 text-lg font-semibold">{{ initials }}</span>
          </div>
          <div>
            <p class="font-medium text-gray-800">{{ auth.user?.name }}</p>
            <p class="text-xs text-gray-400">{{ auth.user?.email }}</p>
            <span class="badge mt-1" :class="roleBadge">{{ roleLabel }}</span>
          </div>
        </div>

        <!-- Edit Nama -->
        <div class="space-y-3">
          <div>
            <label class="form-label">Nama Tampilan</label>
            <input v-model="formProfil.name" class="form-input" />
          </div>
          <div>
            <label class="form-label">Email (tidak bisa diubah)</label>
            <input :value="auth.user?.email" readonly class="form-input bg-gray-50 text-gray-400" />
          </div>
        </div>

        <p v-if="pesanProfil" class="text-xs mt-3" :class="pesanProfil.includes('berhasil') ? 'text-green-600' : 'text-red-500'">
          {{ pesanProfil }}
        </p>
        <button @click="simpanProfil" class="btn btn-primary mt-4">Simpan Perubahan</button>
      </div>

      <!-- Ganti Password -->
      <div class="card p-5">
        <h2 class="text-sm font-semibold text-gray-700 mb-4">Ganti Password</h2>
        <div class="space-y-3">
          <div>
            <label class="form-label">Password Saat Ini</label>
            <input v-model="formPass.current" type="password" placeholder="••••••••" class="form-input" />
          </div>
          <div>
            <label class="form-label">Password Baru</label>
            <input v-model="formPass.newPass" type="password" placeholder="••••••••" class="form-input" />
          </div>
          <div>
            <label class="form-label">Konfirmasi Password Baru</label>
            <input v-model="formPass.confirm" type="password" placeholder="••••••••" class="form-input" />
          </div>
        </div>
        <p v-if="pesanPass" class="text-xs mt-3" :class="pesanPass.includes('berhasil') ? 'text-green-600' : 'text-red-500'">
          {{ pesanPass }}
        </p>
        <button @click="gantiPassword" class="btn btn-primary mt-4">Ganti Password</button>

        <!-- Daftar Permisi -->
        <div class="mt-5 pt-4 border-t border-gray-100">
          <p class="text-xs font-medium text-gray-500 mb-3">Permission Kamu</p>
          <div class="space-y-2">
            <div v-for="p in daftarPermisi" :key="p.key" class="flex items-center gap-2 text-sm">
              <span :class="auth.user?.permissions?.[p.key] ? 'text-green-500' : 'text-red-400'">
                {{ auth.user?.permissions?.[p.key] ? '✓' : '✕' }}
              </span>
              <span class="text-gray-500">{{ p.label }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const daftarPermisi = [
  { key: 'viewEmployees',    label: 'Lihat Karyawan' },
  { key: 'editEmployees',    label: 'Tambah / Edit Karyawan' },
  { key: 'deleteEmployees',  label: 'Hapus Karyawan' },
  { key: 'viewAttendance',   label: 'Lihat Absensi' },
  { key: 'manageAttendance', label: 'Kelola Absensi' },
  { key: 'exportData',       label: 'Export Data' },
]

const initials = computed(() =>
  auth.user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
)

const roleLabel = computed(() => ({
  SUPERADMIN: 'Superadmin', ADMIN_HR: 'Admin HR', OWNER: 'Owner'
}[auth.user?.role]))

const roleBadge = computed(() => ({
  SUPERADMIN: 'badge-blue', ADMIN_HR: 'badge-gray', OWNER: 'badge-green'
}[auth.user?.role]))

// Form profil
const formProfil = reactive({ name: auth.user?.name || '' })
const pesanProfil = ref('')

const simpanProfil = () => {
  if (!formProfil.name) return (pesanProfil.value = 'Nama tidak boleh kosong.')
  auth.updateName(formProfil.name)
  pesanProfil.value = 'Profil berhasil disimpan!'
  setTimeout(() => (pesanProfil.value = ''), 3000)
}

// Form password
const formPass = reactive({ current: '', newPass: '', confirm: '' })
const pesanPass = ref('')

const gantiPassword = () => {
  if (formPass.current !== auth.user?.password)
    return (pesanPass.value = 'Password saat ini salah.')
  if (formPass.newPass.length < 6)
    return (pesanPass.value = 'Password baru minimal 6 karakter.')
  if (formPass.newPass !== formPass.confirm)
    return (pesanPass.value = 'Konfirmasi password tidak cocok.')
  auth.updatePassword(formPass.newPass)
  pesanPass.value = 'Password berhasil diubah!'
  Object.assign(formPass, { current: '', newPass: '', confirm: '' })
  setTimeout(() => (pesanPass.value = ''), 3000)
}
</script>