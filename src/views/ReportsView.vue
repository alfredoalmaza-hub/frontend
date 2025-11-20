<template>
  <div class="p-8 min-h-screen flex flex-col bg-white bg-opacity-70 rounded-lg shadow mx-8 mt-8">
    <h1 class="text-4xl font-bold mb-4 text-deepheader flex items-center">
      <svg class="w-8 h-8 mr-3 text-deepheader" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <rect x="4" y="4" width="16" height="16" rx="2"/>
        <path d="M8 2v4"/>
        <path d="M16 2v4"/>
        <path d="M4 10h16"/>
      </svg>
      Reports
    </h1>
    <p class="mb-8 text-gray-600">View and export attendance and ministry activity reports. Use the filters below to customize your report.</p>

    <!-- Example filters section -->
    <div class="flex flex-wrap items-center gap-4 mb-6">
      <div>
        <label class="block mb-1 text-sm font-semibold text-gray-700">Date Range</label>
        <input type="date" class="border rounded p-2 text-gray-800" />
        <span class="mx-2 text-gray-500">to</span>
        <input type="date" class="border rounded p-2 text-gray-800" />
      </div>
      <div>
        <label class="block mb-1 text-sm font-semibold text-gray-700">Category</label>
        <select class="border rounded p-2 text-gray-800">
          <option>All</option>
          <option>Attendance</option>
          <option>Ministry Activity</option>
        </select>
      </div>
      <button class="bg-deepheader text-white px-4 py-2 rounded hover:bg-indigo-800 transition">
        Filter
      </button>
    </div>

    <!-- Example table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full bg-white">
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

    <!-- Example export button -->
    <div class="mt-8 flex justify-end">
      <button class="bg-yellow-400 hover:bg-yellow-500 text-deepheader font-bold px-6 py-2 rounded shadow transition">
        Export as PDF
      </button>
    </div>
  </div>
</template>
