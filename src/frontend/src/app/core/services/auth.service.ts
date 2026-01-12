import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of, BehaviorSubject } from 'rxjs';
import {
  User,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest
} from '../models';
import { environment } from '../../../environments/environment';

/**
 * Authentication Service
 * 
 * Handles all authentication operations:
 * - Login/Register/Logout
 * - JWT token management (access & refresh tokens)
 * - User state management using Angular Signals
 * - Automatic token refresh
 * 
 * WHY SIGNALS?
 * - Better performance (fine-grained reactivity)
 * - Simpler syntax than RxJS for state management
 * - Automatic change detection
 * - Type-safe computed values
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  
  // Storage keys
  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user';
  
  /**
   * SIGNALS for reactive state management
   * Signals are Angular's new way to manage state reactively
   * Benefits over RxJS BehaviorSubject:
   * - Simpler syntax
   * - Better performance
   * - Automatic change detection
   * - Composable with computed()
   */
  
  // Current user signal (null when not logged in)
  private currentUserSignal = signal<User | null>(null);
  
  // Loading state signal
  private isLoadingSignal = signal<boolean>(false);
  
  // Public read-only access to signals
  public currentUser = this.currentUserSignal.asReadonly();
  public isLoading = this.isLoadingSignal.asReadonly();
  
  /**
   * COMPUTED SIGNALS
   * Automatically recompute when dependencies change
   * These are derived from currentUserSignal
   */
  public isAuthenticated = computed(() => this.currentUser() !== null);
  public isAdmin = computed(() => 
    this.currentUser()?.roles?.includes('Admin') ?? false
  );
  public userDisplayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });
  
  constructor() {
    // Load user from localStorage on service initialization
    this.loadUserFromStorage();
  }
  
  /**
   * Register new user
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    this.isLoadingSignal.set(true);
    
    return this.http.post<AuthResponse>(
      `${environment.apiUrl}/auth/register`,
      request
    ).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error))
    );
  }
  
  /**
   * Login user
   */
  login(request: LoginRequest): Observable<AuthResponse> {
    this.isLoadingSignal.set(true);
    
    return this.http.post<AuthResponse>(
      `${environment.apiUrl}/auth/login`,
      request
    ).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error))
    );
  }
  
  /**
   * Logout user
   * Removes tokens and navigates to login
   */
  logout(): void {
    const userId = this.currentUser()?.id;
    
    if (userId) {
      // Call backend to revoke refresh token
      this.http.post(`${environment.apiUrl}/auth/revoke`, { userId })
        .subscribe({
          complete: () => this.clearAuthData()
        });
    } else {
      this.clearAuthData();
    }
  }
  
  /**
   * Refresh access token using refresh token
   * Called automatically by HTTP interceptor when token expires
   */
  refreshToken(): Observable<AuthResponse | null> {
    const token = this.getToken();
    const refreshToken = this.getRefreshToken();
    
    if (!token || !refreshToken) {
      return of(null);
    }
    
    const request: RefreshTokenRequest = { token, refreshToken };
    
    return this.http.post<AuthResponse>(
      `${environment.apiUrl}/auth/refresh`,
      request
    ).pipe(
      tap(response => {
        // Update tokens in storage
        this.setToken(response.token);
        this.setRefreshToken(response.refreshToken);
      }),
      catchError(error => {
        // Refresh failed - logout user
        this.clearAuthData();
        return of(null);
      })
    );
  }
  
  /**
   * Get current user from API
   * Used to verify token validity and get fresh user data
   */
  getCurrentUser(): Observable<User | null> {
    return this.http.get<User>(`${environment.apiUrl}/auth/me`).pipe(
      tap(user => this.currentUserSignal.set(user)),
      catchError(() => {
        this.clearAuthData();
        return of(null);
      })
    );
  }
  
  /**
   * Token management methods
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
  
  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }
  
  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }
  
  private setRefreshToken(token: string): void {
    localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }
  
  /**
   * Handle successful authentication
   * Stores tokens and user data, updates signals
   */
  private handleAuthSuccess(response: AuthResponse): void {
    // Store in localStorage
    this.setToken(response.token);
    this.setRefreshToken(response.refreshToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
    
    // Update signals
    this.currentUserSignal.set(response.user);
    this.isLoadingSignal.set(false);
    
    // Navigate to home
    this.router.navigate(['/']);
  }
  
  /**
   * Handle authentication error
   */
  private handleAuthError(error: any): Observable<never> {
    this.isLoadingSignal.set(false);
    throw error;
  }
  
  /**
   * Load user from localStorage on app startup
   * This maintains user session across page refreshes
   */
  private loadUserFromStorage(): void {
    const token = this.getToken();
    const userJson = localStorage.getItem(this.USER_KEY);
    
    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as User;
        this.currentUserSignal.set(user);
        
        // Verify token is still valid
        this.getCurrentUser().subscribe();
      } catch (error) {
        this.clearAuthData();
      }
    }
  }
  
  /**
   * Clear all authentication data
   */
  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSignal.set(null);
    this.isLoadingSignal.set(false);
    this.router.navigate(['/auth/login']);
  }
}


