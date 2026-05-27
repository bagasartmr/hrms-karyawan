<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-xl font-semibold text-gray-800">Karyawan</h1>
        <p class="text-sm text-gray-400 mt-0.5">Total {{ filteredKaryawan.length }} karyawan ditemukan</p>
      </div>
      <button
        v-if="canEdit"
        @click="openModal(null)"
        class="btn btn-primary"
      >
        + Tambah Karyawan
      </button>
    </div>

    <!-- Filter & Search -->
    <div class="flex gap-3 mb-4">
      <input
        v-model="search"
        placeholder="Cari nama atau ID..."
        class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 w-56"
      />
      <select
        v-model="filterDept"
        class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
      >
        <option value="">Semua Departemen</option>
        <option v-for="d in daftarDept" :key="d">{{ d }}</option>
      </select>
      <select
        v-model="filterStatus"
        class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
      >
        <option value="">Semua Status</option>
        <option value="AKTIF">Aktif</option>
        <option value="NONAKTIF">Nonaktif</option>
        <option value="RESIGN">Resign</option>
      </select>
    </div>

    <!-- Tabel -->
    <div class="tbl-wrapper">
      <div class="overflow-x-auto">
        <table class="tbl">
          <thead>
            <tr class="border-b border-gray-100 bg-gray-50">
              <th @click="setSort('employeeId')" class="text-left px-5 py-3 text-xs text-gray-400 font-medium cursor-pointer hover:text-blue-500 select-none">
                ID {{ sortIcon('employeeId') }}
              </th>
              <th @click="setSort('nama')" class="sortable"">
                Nama {{ sortIcon('nama') }}
              </th>
              <th @click="setSort('departemen')" class="text-left px-5 py-3 text-xs text-gray-400 font-medium cursor-pointer hover:text-blue-500 select-none">
                Departemen {{ sortIcon('departemen') }}
              </th>
              <th @click="setSort('posisi')" class="text-left px-5 py-3 text-xs text-gray-400 font-medium cursor-pointer hover:text-blue-500 select-none">
                Posisi {{ sortIcon('posisi') }}
              </th>
              <th @click="setSort('tglGabung')" class="text-left px-5 py-3 text-xs text-gray-400 font-medium cursor-pointer hover:text-blue-500 select-none">
                Tgl Gabung {{ sortIcon('tglGabung') }}
              </th>
              <th @click="setSort('status')" class="text-left px-5 py-3 text-xs text-gray-400 font-medium cursor-pointer hover:text-blue-500 select-none">
                Status {{ sortIcon('status') }}
              </th>
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="k in filteredKaryawan"
              :key="k.id"
              class="border-b border-gray-50 hover:bg-gray-50 transition-colors"
            >
              <td class="px-5 py-3">
                <code class="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{{ k.employeeId }}</code>
              </td>
              <td class="px-5 py-3 font-medium text-gray-700">{{ k.nama }}</td>
              <td class="px-5 py-3 text-gray-400">{{ k.departemen }}</td>
              <td class="px-5 py-3 text-gray-400">{{ k.posisi }}</td>
              <td class="px-5 py-3 text-gray-400">{{ formatTanggal(k.tglGabung) }}</td>
              <td class="px-5 py-3">
                <span
                  class="px-2 py-1 rounded-full text-xs font-medium"
                  :class="{
                    'bg-green-100 text-green-700': k.status === 'AKTIF',
                    'bg-red-100 text-red-600':     k.status === 'NONAKTIF',
                    'bg-gray-100 text-gray-500':   k.status === 'RESIGN',
                  }"
                >{{ k.status }}</span>
              </td>
              <td class="px-5 py-3">
                <div class="flex gap-2">
                  <button
                    v-if="canEdit"
                    @click="openModal(k)"
                    class="btn btn-secondary text-xs py-1"
                  >Edit</button>
                  <button
                    v-if="canDelete"
                    @click="confirmDelete(k)"
                    class="btn btn-danger text-xs py-1"
                  >Hapus</button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredKaryawan.length === 0">
              <td colspan="7" class="px-5 py-10 text-center text-gray-400 text-sm">
                Tidak ada karyawan ditemukan
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Tambah / Edit -->
    <div v-if="showModal" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-semibold text-gray-800">{{ editData ? 'Edit Karyawan' : 'Tambah Karyawan' }}</h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600 text-lg">✕</button>
        </div>
        <div class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-gray-500 mb-1 font-medium">Employee ID</label>
              <input v-model="form.employeeId" readonly class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-400" />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1 font-medium">Status</label>
              <select v-model="form.status" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500">
                <option value="AKTIF">Aktif</option>
                <option value="NONAKTIF">Nonaktif</option>
                <option value="RESIGN">Resign</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs text-gray-500 mb-1 font-medium">Nama Lengkap</label>
            <input v-model="form.nama" placeholder="Nama lengkap" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-gray-500 mb-1 font-medium">Departemen</label>
              <select v-model="form.departemen" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500">
                <option v-for="d in daftarDept" :key="d">{{ d }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1 font-medium">Posisi</label>
              <input v-model="form.posisi" placeholder="cth: Software Engineer" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs text-gray-500 mb-1 font-medium">Tanggal Bergabung</label>
            <input v-model="form.tglGabung" type="date" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
          </div>
        </div>
        <div class="flex gap-2 justify-end mt-5">
          <button @click="showModal = false" class="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">Batal</button>
          <button @click="simpanKaryawan" class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            {{ editData ? 'Simpan Perubahan' : 'Tambah' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Konfirmasi Hapus -->
    <div v-if="showConfirmDelete" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
        <h2 class="font-semibold text-gray-800 mb-2">Hapus Karyawan?</h2>
        <p class="text-sm text-gray-400 mb-5">
          Yakin ingin menghapus <span class="font-medium text-gray-700">{{ deleteTarget?.nama }}</span>? Tindakan ini tidak bisa dibatalkan.
        </p>
        <div class="flex gap-2 justify-end">
          <button @click="showConfirmDelete = false" class="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">Batal</button>
          <button @click="hapusKaryawan" class="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">Hapus</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useEmployeeStore } from '@/stores/employee'

const auth = useAuthStore()
const employeeStore = useEmployeeStore()

// Permission
const canEdit   = computed(() => auth.user?.role === 'SUPERADMIN' || auth.user?.role === 'ADMIN_HR')
const canDelete = computed(() => auth.user?.role === 'SUPERADMIN')

// Filter
const search       = ref('')
const filterDept   = ref('')
const filterStatus = ref('')
const daftarDept   = ['Engineering','HR','Marketing','Finance','Operations','Sales','Design']

// Sort
const sortKey = ref('nama')
const sortAsc = ref(true)

const setSort = (key) => {
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value
  } else {
    sortKey.value = key
    sortAsc.value = true
  }
}

const sortIcon = (key) => {
  if (sortKey.value !== key) return '↕'
  return sortAsc.value ? '↑' : '↓'
}

const filteredKaryawan = computed(() => {
  let hasil = employeeStore.karyawan.filter(k => {
    const q = search.value.toLowerCase()
    const cocokCari   = !q || k.nama.toLowerCase().includes(q) || k.employeeId.toLowerCase().includes(q)
    const cocokDept   = !filterDept.value   || k.departemen === filterDept.value
    const cocokStatus = !filterStatus.value || k.status === filterStatus.value
    return cocokCari && cocokDept && cocokStatus
  })

  // Sort
  hasil = [...hasil].sort((a, b) => {
    let valA = a[sortKey.value] ?? ''
    let valB = b[sortKey.value] ?? ''

    // Khusus tanggal
    if (sortKey.value === 'tglGabung') {
      valA = new Date(valA)
      valB = new Date(valB)
      return sortAsc.value ? valA - valB : valB - valA
    }

    // String biasa
    valA = String(valA).toLowerCase()
    valB = String(valB).toLowerCase()
    if (valA < valB) return sortAsc.value ? -1 : 1
    if (valA > valB) return sortAsc.value ? 1 : -1
    return 0
  })

  return hasil
})

// Modal
const showModal  = ref(false)
const editData   = ref(null)
const form = reactive({ employeeId: '', nama: '', departemen: 'Engineering', posisi: '', tglGabung: '', status: 'AKTIF' })

const openModal = (karyawan) => {
  editData.value = karyawan
  if (karyawan) {
    Object.assign(form, karyawan)
  } else {
    const nextNum = String(employeeStore.karyawan.length + 1).padStart(3, '0')
    Object.assign(form, { employeeId: `EMP-${nextNum}`, nama: '', departemen: 'Engineering', posisi: '', tglGabung: '', status: 'AKTIF' })
  }
  showModal.value = true
}

const simpanKaryawan = () => {
  if (!form.nama || !form.posisi || !form.tglGabung) return alert('Mohon lengkapi semua field!')
  if (editData.value) {
    employeeStore.updateKaryawan({ ...form })
  } else {
    employeeStore.tambahKaryawan({ ...form, id: 'e' + Date.now() })
  }
  showModal.value = false
}

// Hapus
const showConfirmDelete = ref(false)
const deleteTarget      = ref(null)

const confirmDelete = (k) => { deleteTarget.value = k; showConfirmDelete.value = true }
const hapusKaryawan = () => {
  employeeStore.hapusKaryawan(deleteTarget.value.id)
  showConfirmDelete.value = false
}

// Format tanggal
const formatTanggal = (tgl) => new Date(tgl).toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' })
</script>