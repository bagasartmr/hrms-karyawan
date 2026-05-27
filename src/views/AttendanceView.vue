<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Absensi</h1>
        <p class="page-subtitle">Data kehadiran karyawan</p>
      </div>
      <div class="flex gap-2">
        <button v-if="canManage" @click="openManual" class="btn btn-secondary">
          + Manual Entry
        </button>
        <button v-if="canExport" @click="exportCSV" class="btn btn-primary">
          ⬇ Export CSV
        </button>
      </div>
    </div>

    <!-- Filter Tanggal -->
    <div class="flex items-center gap-3 mb-4">
      <label class="text-sm text-gray-500">Tanggal:</label>
      <input
        v-model="filterTanggal"
        type="date"
        class="form-input"
        style="width:160px"
      />
      <span class="text-sm text-gray-400">
        {{ filteredAbsensi.length }} data ditemukan
      </span>
    </div>

    <!-- Tabel -->
    <div class="tbl-wrapper">
      <div class="overflow-x-auto">
        <table class="tbl">
          <thead>
            <tr>
              <th>Karyawan</th>
              <th>Departemen</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
              <th>Catatan</th>
              <th v-if="canManage">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredAbsensi" :key="item.id">
              <td class="font-medium text-gray-700">{{ item.nama }}</td>
              <td class="text-gray-400">{{ item.departemen }}</td>
              <td class="text-gray-600">{{ item.checkIn || '—' }}</td>
              <td class="text-gray-600">{{ item.checkOut || '—' }}</td>
              <td>
                <span class="badge" :class="badgeStatus(item.status)">
                  {{ item.status }}
                </span>
              </td>
              <td class="text-gray-400 text-xs">{{ item.catatan || '—' }}</td>
              <td v-if="canManage">
                <div class="flex gap-2">
                  <button
                    v-if="!item.checkIn"
                    @click="checkIn(item)"
                    class="btn btn-primary text-xs py-1"
                  >Masuk</button>
                  <button
                    v-if="item.checkIn && !item.checkOut"
                    @click="checkOut(item)"
                    class="btn btn-secondary text-xs py-1"
                  >Pulang</button>
                  <button
                    @click="openEdit(item)"
                    class="btn btn-secondary text-xs py-1"
                  >Edit</button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredAbsensi.length === 0">
              <td :colspan="canManage ? 7 : 6" class="text-center py-10 text-gray-400">
                Tidak ada data absensi untuk tanggal ini
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Manual Entry / Edit -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-box" style="max-width:420px">
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-semibold text-gray-800">
            {{ editTarget ? 'Edit Absensi' : 'Manual Entry' }}
          </h2>
          <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div class="space-y-3">
          <!-- Pilih karyawan (hanya saat tambah baru) -->
          <div v-if="!editTarget">
            <label class="form-label">Karyawan</label>
            <select v-model="form.nama" class="form-input">
              <option value="">Pilih karyawan...</option>
              <option v-for="k in karyawanAktif" :key="k.id" :value="k.nama">
                {{ k.nama }} — {{ k.departemen }}
              </option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="form-label">Check In</label>
              <input v-model="form.checkIn" type="time" class="form-input" />
            </div>
            <div>
              <label class="form-label">Check Out</label>
              <input v-model="form.checkOut" type="time" class="form-input" />
            </div>
          </div>

          <div>
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-input">
              <option value="Hadir">Hadir</option>
              <option value="Terlambat">Terlambat</option>
              <option value="Absen">Absen</option>
              <option value="Izin">Izin</option>
            </select>
          </div>

          <div>
            <label class="form-label">Catatan</label>
            <input
              v-model="form.catatan"
              placeholder="Opsional..."
              class="form-input"
            />
          </div>
        </div>

        <div class="flex gap-2 justify-end mt-5">
          <button @click="showModal = false" class="btn btn-secondary">Batal</button>
          <button @click="simpanAbsensi" class="btn btn-primary">Simpan</button>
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
const empStore = useEmployeeStore()

// Permission
const canManage = computed(() =>
  auth.user?.role === 'SUPERADMIN' || auth.user?.role === 'ADMIN_HR'
)
const canExport = computed(() =>
  auth.user?.role === 'SUPERADMIN' || auth.user?.role === 'ADMIN_HR'
)

// Filter tanggal — default hari ini
const today = new Date().toISOString().split('T')[0]
const filterTanggal = ref(today)

// Ambil data dari store
const karyawanAktif = computed(() =>
  empStore.karyawan.filter(k => k.status === 'AKTIF')
)

const filteredAbsensi = computed(() =>
  empStore.absensiHarian.filter(a => a.tanggal === filterTanggal.value)
)

// Badge warna status
const badgeStatus = (status) => ({
  'badge-green':  status === 'Hadir',
  'badge-yellow': status === 'Terlambat',
  'badge-red':    status === 'Absen',
  'badge-blue':   status === 'Izin',
})

// Check In otomatis
const checkIn = (item) => {
  const now = new Date()
  const jam = now.toTimeString().slice(0, 5)
  const status = now.getHours() >= 9 ? 'Terlambat' : 'Hadir'
  empStore.updateAbsensi(item.id, { checkIn: jam, status })
}

// Check Out otomatis
const checkOut = (item) => {
  const jam = new Date().toTimeString().slice(0, 5)
  empStore.updateAbsensi(item.id, { checkOut: jam })
}

// Modal
const showModal  = ref(false)
const editTarget = ref(null)
const form = reactive({ nama: '', checkIn: '', checkOut: '', status: 'Hadir', catatan: '' })

const openManual = () => {
  editTarget.value = null
  Object.assign(form, { nama: '', checkIn: '', checkOut: '', status: 'Hadir', catatan: '' })
  showModal.value = true
}

const openEdit = (item) => {
  editTarget.value = item
  Object.assign(form, {
    nama: item.nama,
    checkIn: item.checkIn || '',
    checkOut: item.checkOut || '',
    status: item.status,
    catatan: item.catatan || ''
  })
  showModal.value = true
}

const simpanAbsensi = () => {
  if (editTarget.value) {
    empStore.updateAbsensi(editTarget.value.id, { ...form })
  } else {
    if (!form.nama) return alert('Pilih karyawan dulu!')
    const karyawan = empStore.karyawan.find(k => k.nama === form.nama)
    empStore.tambahAbsensi({
      id: 'a' + Date.now(),
      nama: form.nama,
      departemen: karyawan?.departemen || '',
      tanggal: filterTanggal.value,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      status: form.status,
      catatan: form.catatan,
    })
  }
  showModal.value = false
}

// Export CSV
const exportCSV = () => {
  const rows = [['Nama','Departemen','Tanggal','Check In','Check Out','Status','Catatan']]
  filteredAbsensi.value.forEach(a => {
    rows.push([a.nama, a.departemen, a.tanggal, a.checkIn||'', a.checkOut||'', a.status, a.catatan||''])
  })
  const csv = rows.map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `absensi-${filterTanggal.value}.csv`
  link.click()
}
</script>