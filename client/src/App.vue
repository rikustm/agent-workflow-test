<script setup>
import { onMounted } from 'vue';
import { useHealthStore } from './stores/health';

const healthStore = useHealthStore();

onMounted(() => {
  healthStore.checkHealth();
});
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Agent Workflow Test</h1>
      <p class="text-gray-600">{{ healthStore.message }}</p>
    </div>
  </div>
</template>
