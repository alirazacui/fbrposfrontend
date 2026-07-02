<template>
  <!-- Search and Filters -->
  <div class="mb-6 flex items-center justify-between">
    <div class="flex-1 max-w-md relative">
      <svg class="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder="Type to search"
        class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
    </div>
    <button class="ml-4 flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
      <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
      <span class="text-sm font-medium text-gray-700">Filters</span>
    </button>
  </div>

  <!-- Table -->
  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b border-gray-200">
        <tr>
          <th class="px-6 py-4 text-left">
            <input type="checkbox" class="rounded border-gray-300" />
          </th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Code</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Tenant</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">City</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Province</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Is active</th>
          <th class="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Is default</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr v-for="branch in branches" :key="branch.id" class="hover:bg-gray-50 transition">
          <td class="px-6 py-4">
            <input type="checkbox" class="rounded border-gray-300" />
          </td>
          <td class="px-6 py-4 font-medium text-gray-900">{{ branch.name }}</td>
          <td class="px-6 py-4 text-gray-600">{{ branch.code }}</td>
          <td class="px-6 py-4 text-gray-600">{{ branch.tenant }}</td>
          <td class="px-6 py-4 text-gray-600">{{ branch.city }}</td>
          <td class="px-6 py-4 text-gray-600">{{ branch.province }}</td>
          <td class="px-6 py-4">
            <span v-if="branch.is_active" class="text-green-600 text-lg">✓</span>
            <span v-else class="text-red-600 text-lg">✕</span>
          </td>
          <td class="px-6 py-4">
            <span v-if="branch.is_default" class="text-green-600 text-lg">✓</span>
            <span v-else class="text-red-600 text-lg">✕</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Pagination -->
  <div class="mt-4 text-sm text-gray-600">
    {{ branches.length }} branches
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const branches = ref([
  { id: 1, name: 'G M TRADERS', code: '1234', tenant: 'G M TRADERS', city: 'PAKPATTAN', province: 'Punjab', is_active: true, is_default: false },
  { id: 2, name: 'UMAR KARAYANA STORE', code: '1122', tenant: 'UMAR KARAYANA STORE', city: 'PAKPATTAN', province: 'Punjab', is_active: true, is_default: false },
  { id: 3, name: 'asdf dasf', code: 'sadf', tenant: 'M/S NEW MUBASHAR AUTOS', city: 'asdf', province: 'Punjab', is_active: false, is_default: false },
  { id: 4, name: 'HQ', code: 'HQ', tenant: 'M/S NEW MUBASHAR AUTOS', city: '-', province: 'Punjab', is_active: true, is_default: true },
  { id: 5, name: 'HQ', code: 'HQ', tenant: 'Ali Abbas Traders', city: '-', province: 'Punjab', is_active: true, is_default: true },
  { id: 6, name: 'Main Branch', code: 'MAIN', tenant: 'Demo Pizza Shop', city: 'Lahore', province: 'Punjab', is_active: true, is_default: true },
  { id: 7, name: 'Main Branch', code: 'MAIN', tenant: 'Demo Pizza & Burger', city: 'Lahore', province: 'Punjab', is_active: true, is_default: true },
  { id: 8, name: 'HQ', code: 'HQ', tenant: 'BABA fareed traders', city: '-', province: 'Sindh', is_active: true, is_default: true },
  { id: 9, name: 'PEER TRADERS', code: 'PT-MAIN', tenant: 'PEER TRADERS', city: 'Lahore', province: 'Punjab', is_active: true, is_default: false },
  { id: 10, name: 'PDF QA', code: 'PDFQA', tenant: 'PEER TRADERS', city: 'Lahore', province: 'Punjab', is_active: false, is_default: false },
  { id: 11, name: 'Del Test', code: 'DEL1', tenant: 'PEER TRADERS', city: 'x', province: 'Punjab', is_active: false, is_default: false },
  { id: 12, name: 'QA Test Branch', code: 'QA1', tenant: '', city: 'Lahore', province: 'Punjab', is_active: false, is_default: false },
])
</script>

<style scoped>
/* Smooth transitions */
* {
  transition: background-color 0.2s ease;
}
</style>
