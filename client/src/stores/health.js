import { defineStore } from 'pinia';
import axios from 'axios';

export const useHealthStore = defineStore('health', {
  state: () => ({
    message: '',
    loading: false,
    error: null,
    status: null,
  }),
  actions: {
    async checkHealth() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await axios.get('/api/health', {
          timeout: 5000, // 5 second timeout
        });
        
        this.message = response.data.message;
        this.status = response.data.status;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        
        // Handle different error types
        if (error.code === 'ECONNABORTED') {
          this.error = 'Request timeout - server took too long to respond';
        } else if (error.code === 'ERR_NETWORK') {
          this.error = 'Network error - unable to reach server';
        } else if (error.response) {
          // Server responded with error status
          this.error = `Server error: ${error.response.status} ${error.response.statusText}`;
        } else if (error.request) {
          // Request made but no response received
          this.error = 'No response from server - please check if the server is running';
        } else {
          // Something else happened
          this.error = 'An unexpected error occurred';
        }
        
        this.message = '';
        this.status = 'error';
      }
    },
    
    retry() {
      this.checkHealth();
    },
  },
});
