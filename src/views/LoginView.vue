<template>
  <div class="flex items-center justify-center min-h-screen bg-gradient-to-b from-white via-purple-200 to-purple-900">
    <div class="bg-white bg-opacity-20 backdrop-blur rounded-lg p-8 shadow-lg w-full max-w-sm">
      <h2 class="text-2xl font-bold mb-6 text-center text-purple-800">Login</h2>
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block text-purple-800 mb-2" for="username">Username</label>
          <input
            v-model="username"
            id="username"
            type="text"
            class="w-full px-4 py-2 rounded border border-purple-400 bg-gray-50 focus:outline-none text-gray-900"
            placeholder="Enter your username"
            required
          />
        </div>
        <div class="mb-4">
          <label class="block text-purple-800 mb-2" for="password">Password</label>
          <input
            v-model="password"
            id="password"
            type="password"
            class="w-full px-4 py-2 rounded border border-purple-400 bg-gray-50 focus:outline-none text-gray-900"
            placeholder="Enter your password"
            required
          />
        </div>
        <button
          type="submit"
          class="w-full py-2 mt-4 bg-purple-700 text-white rounded hover:bg-purple-800 transition"
        >
          Login
        </button>
        <p v-if="error" class="text-red-600 text-center mt-3">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

function handleLogin() {
  // Simple authentication (demo only)
  if (username.value === 'admin' && password.value === 'admin') {
    router.push('/dashboard')
  } else {
    error.value = 'Invalid username or password'
  }
}
</script>
