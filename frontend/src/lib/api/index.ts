import authService from './auth';

// Named exports for individual services
export {
  authService
};

// Combined API object
const api = {
  auth: authService,
};

// Default export
export default api;