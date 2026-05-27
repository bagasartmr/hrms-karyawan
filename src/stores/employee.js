import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const KARYAWAN = [
  { id: 'e1', employeeId: 'EMP-001', nama: 'Andi Pratama',   departemen: 'Engineering', posisi: 'Software Engineer', tglGabung: '2022-01-15', status: 'AKTIF' },
  { id: 'e2', employeeId: 'EMP-002', nama: 'Budi Santoso',   departemen: 'HR',          posisi: 'HR Manager',        tglGabung: '2021-06-01', status: 'AKTIF' },
  { id: 'e3', employeeId: 'EMP-003', nama: 'Citra Dewi',     departemen: 'Marketing',   posisi: 'Marketing Lead',    tglGabung: '2022-03-10', status: 'AKTIF' },
  { id: 'e4', employeeId: 'EMP-004', nama: 'Dodi Rahman',    departemen: 'Finance',     posisi: 'Finance Analyst',   tglGabung: '2020-09-01', status: 'AKTIF' },
  { id: 'e5', employeeId: 'EMP-005', nama: 'Eka Wulandari',  departemen: 'Operations',  posisi: 'Operations Head',   tglGabung: '2019-07-15', status: 'AKTIF' },
  { id: 'e6', employeeId: 'EMP-006', nama: 'Feri Gunawan',   departemen: 'Sales',       posisi: 'Sales Rep',         tglGabung: '2023-01-20', status: 'AKTIF' },
  { id: 'e7', employeeId: 'EMP-007', nama: 'Gita Sari',      departemen: 'Design',      posisi: 'UI Designer',       tglGabung: '2022-11-05', status: 'AKTIF' },
  { id: 'e8', employeeId: 'EMP-008', nama: 'Hendra Lim',     departemen: 'Engineering', posisi: 'Senior Developer',  tglGabung: '2021-02-28', status: 'NONAKTIF' },
  { id: 'e9', employeeId: 'EMP-009', nama: 'Indah Permata',  departemen: 'HR',          posisi: 'Recruiter',         tglGabung: '2023-04-01', status: 'AKTIF' },
  { id: 'e10',employeeId: 'EMP-010', nama: 'Joko Widodo',    departemen: 'Finance',     posisi: 'Accountant',        tglGabung: '2020-12-15', status: 'RESIGN' },
]

const ABSENSI = [
  { id: 'a1', nama: 'Andi Pratama',  departemen: 'Engineering', checkIn: '08:02', checkOut: '17:10', status: 'Hadir' },
  { id: 'a2', nama: 'Budi Santoso',  departemen: 'HR',          checkIn: '08:15', checkOut: '17:00', status: 'Hadir' },
  { id: 'a3', nama: 'Citra Dewi',    departemen: 'Marketing',   checkIn: '09:10', checkOut: '17:30', status: 'Terlambat' },
  { id: 'a4', nama: 'Dodi Rahman',   departemen: 'Finance',     checkIn: '—',     checkOut: '—',     status: 'Absen' },
  { id: 'a5', nama: 'Eka Wulandari', departemen: 'Operations',  checkIn: '08:00', checkOut: '17:00', status: 'Hadir' },
  { id: 'a6', nama: 'Feri Gunawan',  departemen: 'Sales',       checkIn: '—',     checkOut: '—',     status: 'Izin' },
  { id: 'a7', nama: 'Gita Sari',     departemen: 'Design',      checkIn: '08:30', checkOut: '17:15', status: 'Hadir' },
]

export const useEmployeeStore = defineStore('employee', () => {
  const karyawan = ref(KARYAWAN)
  const absensi = ref(ABSENSI)

  const stats = computed(() => ({
    total: karyawan.value.length,
    aktif: karyawan.value.filter(k => k.status === 'AKTIF').length,
    hadir: absensi.value.filter(a => a.status === 'Hadir').length,
    absen: absensi.value.filter(a => a.status === 'Absen').length,
    terlambat: absensi.value.filter(a => a.status === 'Terlambat').length,
  }))

  const recentAttendance = computed(() => absensi.value.slice(0, 10))

// Tambah karyawan baru
  const tambahKaryawan = (data) => {
    karyawan.value.push(data)
  }

  // Update karyawan
  const updateKaryawan = (data) => {
    const idx = karyawan.value.findIndex(k => k.id === data.id)
    if (idx !== -1) karyawan.value[idx] = data
  }

  // Hapus karyawan
  const hapusKaryawan = (id) => {
    karyawan.value = karyawan.value.filter(k => k.id !== id)
  }

  return { karyawan, absensi, stats, recentAttendance, tambahKaryawan, updateKaryawan, hapusKaryawan }
})