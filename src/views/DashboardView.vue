<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-xl font-semibold text-gray-800">Dashboard</h1>
        <p class="text-sm text-gray-400 mt-0.5">Selamat datang, {{ auth.user?.name }}!</p>
      </div>
      <p class="text-sm text-gray-400">{{ todayDate }}</p>
    </div>

    <!-- Stat Cards -->
    <div class="grid grid-cols-4 gap-4 mb-6">
      <div class="bg-white border border-gray-100 rounded-xl p-4">
        <p class="text-xs text-gray-400 mb-1">Total Karyawan</p>
        <p class="text-2xl font-semibold text-gray-800">{{ stats.total }}</p>
        <p class="text-xs text-green-500 mt-1">{{ stats.aktif }} aktif</p>
      </div>
      <div class="bg-white border border-gray-100 rounded-xl p-4">
        <p class="text-xs text-gray-400 mb-1">Hadir Hari Ini</p>
        <p class="text-2xl font-semibold text-green-600">{{ stats.hadir }}</p>
      </div>
      <div class="bg-white border border-gray-100 rounded-xl p-4">
        <p class="text-xs text-gray-400 mb-1">Tidak Hadir</p>
        <p class="text-2xl font-semibold text-red-500">{{ stats.absen }}</p>
      </div>
      <div class="bg-white border border-gray-100 rounded-xl p-4">
        <p class="text-xs text-gray-400 mb-1">Terlambat</p>
        <p class="text-2xl font-semibold text-yellow-500">{{ stats.terlambat }}</p>
      </div>
    </div>

    <!-- Tabel Absensi Terbaru -->
    <div class="bg-white border border-gray-100 rounded-xl">
      <div class="px-5 py-4 border-b border-gray-100">
        <h2 class="text-sm font-semibold text-gray-700">Absensi Terbaru</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Karyawan</th>
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Departemen</th>
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Check In</th>
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Check Out</th>
              <th class="text-left px-5 py-3 text-xs text-gray-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in recentAttendance"
              :key="item.id"
              class="border-b border-gray-50 hover:bg-gray-50 transition-colors"
            >
              <td class="px-5 py-3 text-gray-700 font-medium">{{ item.nama }}</td>
              <td class="px-5 py-3 text-gray-400">{{ item.departemen }}</td>
              <td class="px-5 py-3 text-gray-600">{{ item.checkIn }}</td>
              <td class="px-5 py-3 text-gray-600">{{ item.checkOut }}</td>
              <td class="px-5 py-3">
                <span
                  class="px-2 py-1 rounded-full text-xs font-medium"
                  :class="{
                    'bg-green-100 text-green-700': item.status === 'Hadir',
                    'bg-red-100 text-red-600':    item.status === 'Absen',
                    'bg-yellow-100 text-yellow-600': item.status === 'Terlambat',
                    'bg-blue-100 text-blue-600':  item.status === 'Izin',
                  }"
                >{{ item.status }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useEmployeeStore } from '@/stores/employee'

const auth = useAuthStore()
const employeeStore = useEmployeeStore()

const todayDate = new Date().toLocaleDateString('id-ID', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
})

const stats = computed(() => employeeStore.stats)
const recentAttendance = computed(() => employeeStore.recentAttendance)
</script>