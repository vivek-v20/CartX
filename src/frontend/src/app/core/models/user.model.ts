/**
 * User interface representing authenticated user data
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
}

/**
 * Authentication response from API
 */
export interface AuthResponse {
  token: string;
  refreshToken: string;
  expiration: string;
  user: User;
}

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Registration request payload
 */
export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

/**
 * Refresh token request payload
 */
export interface RefreshTokenRequest {
  token: string;
  refreshToken: string;
}



