<script setup>
import { ref } from 'vue'
import logo from '../assets/c-logo.jpg'

const menuOpen = ref(true)
</script>

<template>
  <div class="flex min-h-screen relative">
    <!-- Sidebar -->
    <aside
      v-show="menuOpen"
      class="w-64 bg-white bg-opacity-80 shadow-lg flex flex-col border-r border-yellow-400 h-screen transition-all duration-300"
    >
      <div class="p-6">
        <span class="block text-lg mb-6">Menu</span>
        <nav>
          <ul>
            <li class="flex items-center mb-6 text-gray-500 hover:text-purple-700 cursor-pointer">
              <router-link to="/dashboard" class="flex items-center w-full">Dashboard</router-link>
            </li>
            <li class="flex items-center mb-6 text-gray-500 hover:text-purple-700 cursor-pointer">
              Aspirants
            </li>
            <li class="flex items-center mb-6 text-gray-500 hover:text-purple-700">
              <router-link to="/reports" class="flex items-center w-full font-semibold text-deepheader">
                Reports
              </router-link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>

    <!-- Main content area -->
    <div class="flex-1 flex flex-col relative">
      <!-- Header -->
      <header
        class="text-white flex items-center justify-between px-8 py-4 border-b-4 border-yellow-400"
        style="background-color: #2c237e"
      >
        <div class="flex items-center">
          <img :src="logo" alt="Logo" class="w-14 h-14 rounded-full mr-4" />
          <div class="font-serif text-lg tracking-wider">
            <h4>
              ALTAR SERVER RECRUITMENT ATTENDANCE CHECKER<br />
              <span style="font-size: 15px; color: rgb(203, 203, 203)">
                Saint Christopher Parish
              </span>
            </h4>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-xl"><i class="fas fa-bell"></i></span>
          <span class="text-xl"><i class="fas fa-user-circle"></i></span>
        </div>
      </header>
      <!-- Toggle button directly below header -->
      <div class="mt-0 ml-0">
        <button
          @click="menuOpen = !menuOpen"
          class="mt-2 ml-2 text-white rounded-full p-2 w-10 h-10 flex items-center justify-center focus:outline-none transition"
          aria-label="Toggle sidebar"
          style="box-shadow: none; border: none; background-color: #2c237e"
        >
          <svg
            v-if="menuOpen"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>

      <!-- Reports Content -->
      <main class="flex-1 relative overflow-auto">
        <div class="relative z-10 flex flex-col h-full justify-start items-start text-left py-24 pl-24">
          <h1 class="text-5xl font-serif font-bold text-deepheader mb-4 flex items-center">
            <svg class="w-10 h-10 mr-4 text-yellow-400" fill="none" stroke="currentColor" stroke-width="2"
                 viewBox="0 0 24 24">
              <rect x="4" y="4" width="16" height="16" rx="2"/>
              <path d="M8 2v4"/>
              <path d="M16 2v4"/>
              <path d="M4 10h16"/>
            </svg>
            Reports
          </h1>
          <p class="mb-6 text-gray-700 max-w-2xl">Here you can view and manage altar server attendance and activity reports. Use the filter options below to generate custom summaries and export data for your records.</p>

          <!-- Example filter section -->
          <div class="flex flex-wrap gap-4 mb-8">
            <div>
              <label class="block mb-1 text-sm font-semibold text-gray-700">Date Range</label>
              <input type="date" class="border rounded p-2 text-gray-800"/>
              <span class="mx-2 text-gray-500">to</span>
              <input type="date" class="border rounded p-2 text-gray-800"/>
            </div>
            <div>
              <label class="block mb-1 text-sm font-semibold text-gray-700">Category</label>
              <select class="border rounded p-2 text-gray-800">
                <option>All</option>
                <option>Attendance</option>
                <option>Ministry Activity</option>
              </select>
            </div>
            <button class="bg-deepheader text-white px-4 py-2 rounded hover:bg-indigo-800 transition font-semibold">
              Filter
            </button>
          </div>

          <!-- Example reports table -->
          <div class="overflow-x-auto bg-white bg-opacity-90 rounded-lg shadow mb-8">
            <table class="min-w-full bg-white rounded">
              <thead>
                <tr>
                  <th class="py-2 px-4 border-b text-left text-deepheader text-sm font-bold">Date</th>
                  <th class="py-2 px-4 border-b text-left text-deepheader text-sm font-bold">Type</th>
                  <th class="py-2 px-4 border-b text-left text-deepheader text-sm font-bold">Details</th>
                  <th class="py-2 px-4 border-b text-left text-deepheader text-sm font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="py-2 px-4 border-b">2025-11-10</td>
                  <td class="py-2 px-4 border-b">Attendance</td>
                  <td class="py-2 px-4 border-b">Sunday Service</td>
                  <td class="py-2 px-4 border-b">
                    <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Present</span>
                  </td>
                </tr>
                <tr>
                  <td class="py-2 px-4 border-b">2025-11-12</td>
                  <td class="py-2 px-4 border-b">Ministry Activity</td>
                  <td class="py-2 px-4 border-b">Practice Session</td>
                  <td class="py-2 px-4 border-b">
                    <span class="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Absent</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Export button -->
          <div class="mt-4 flex justify-end w-full pr-8">
            <button class="bg-yellow-400 hover:bg-yellow-500 text-deepheader font-bold px-6 py-2 rounded shadow transition">
              Export as PDF
            </button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
