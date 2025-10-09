import api from '@/lib/axios';
import { AuthTokens, AuthUser, LoginPayload, SignupPayload, OAuthResponse } from '@/types/auth';

// Response types
interface AuthResponse {
  success: boolean;
  token: string;
  user: AuthUser;
}

// Error response type
interface ErrorResponse {
  success: boolean;
  message?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

// Auth service for handling authentication API calls
export const authService = {
  /**
   * Get the Google OAuth URL
   */
  getGoogleAuthUrl(): string {
    // This should match your backend's Google auth endpoint
    return `${process.env.NEXT_PUBLIC_API_URL || '/api'}/auth/google`;
  },

  /**
   * Process the OAuth callback response
   * @param token - The token received from the OAuth provider
   */
  async processOAuthCallback(token: string): Promise<AuthResponse> {
    // For Google OAuth we just use the token directly
    // For safety, we could validate the token on the backend
    return {
      success: true,
      token,
      user: await this.getProfile(), // Get user details
    };
  },
  /**
   * Register a new user
   * @param payload - User registration data
   */
  async register(payload: SignupPayload): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/register', payload);
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: ErrorResponse } };
      if (axiosError.response?.data) {
        throw axiosError.response.data;
      }
      throw { success: false, message: 'An unexpected error occurred' };
    }
  },

  /**
   * Login an existing user
   * @param payload - User login credentials
   */
  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', payload);
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: ErrorResponse } };
      if (axiosError.response?.data) {
        throw axiosError.response.data;
      }
      throw { success: false, message: 'An unexpected error occurred' };
    }
  },

  /**
   * Get the current user's profile
   */
  async getProfile(): Promise<AuthUser> {
    try {
      const response = await api.get<{ success: boolean; user: AuthUser }>('/auth/profile');
      return response.data.user;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: ErrorResponse } };
      if (axiosError.response?.data) {
        throw axiosError.response.data;
      }
      throw { success: false, message: 'An unexpected error occurred' };
    }
  },

  /**
   * Log out the current user (client-side only)
   * No API call needed as we're using JWT
   */
  logout(): void {
    // Client-side logout is handled in the auth hooks
  }
};

export default authService;