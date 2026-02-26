<script setup>
import { onMounted } from 'vue';
import { useHealthStore } from './stores/health';

const healthStore = useHealthStore();

onMounted(() => {
  healthStore.checkHealth();
});

const handleRetry = () => {
  healthStore.retry();
};
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
      <h1 class="text-3xl font-bold text-gray-800 mb-6 text-center">
        Agent Workflow Test
      </h1>

      <!-- Loading State -->
      <div v-if="healthStore.loading" class="text-center py-4">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
        <p class="text-gray-600">Connecting to server...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="healthStore.error" class="text-center">
        <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <svg class="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <h2 class="text-lg font-semibold text-red-800 mb-2">Connection Failed</h2>
          <p class="text-red-700 text-sm mb-4">{{ healthStore.error }}</p>
        </div>
        
        <button 
          @click="handleRetry"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
          Retry Connection
        </button>

        <div class="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-600">
          <p class="font-semibold mb-1">Troubleshooting:</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Ensure the server is running on port 3000</li>
            <li>Check your network connection</li>
            <li>Verify the API endpoint is accessible</li>
          </ul>
        </div>
      </div>

      <!-- Success State -->
      <div v-else class="text-center">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <svg class="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <h2 class="text-lg font-semibold text-green-800 mb-2">Connected Successfully</h2>
          <p class="text-green-700">{{ healthStore.message }}</p>
        </div>
        
        <button 
          @click="handleRetry"
          class="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
        >
          Check Again
        </button>
      </div>
    </div>
  </div>
</template>
