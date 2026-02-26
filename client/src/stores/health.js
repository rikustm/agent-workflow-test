import { defineStore } from 'pinia';
import axios from 'axios';

export const useHealthStore = defineStore('health', {
  state: () => ({
    message: 'Loading...'
  }),
  actions: {
    async checkHealth() {
      try {
        const response = await axios.get('/api/health');
        this.message = response.data.message;
      } catch (error) {
        this.message = 'Failed to connect to server';
      }
    }
  }
});
