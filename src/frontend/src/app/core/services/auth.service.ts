import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import {
  User,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest
} from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user';

  private currentUserSignal = signal<User | null>(null);
  private isLoadingSignal = signal<boolean>(false);

  public currentUser = this.currentUserSignal.asReadonly();
  public isLoading = this.isLoadingSignal.asReadonly();

  public isAuthenticated = computed(() => this.currentUser() !== null);
  public isAdmin = computed(() =>
    this.currentUser()?.roles?.includes('Admin') ?? false
  );
  public userDisplayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  constructor() {
    this.loadUserFromStorage();
  }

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

  logout(): void {
    const userId = this.currentUser()?.id;
    if (userId) {
      this.http.post(`${environment.apiUrl}/auth/revoke`, { userId })
        .subscribe({ complete: () => this.clearAuthData() });
    } else {
      this.clearAuthData();
    }
  }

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
        this.setToken(response.token);
        this.setRefreshToken(response.refreshToken);
      }),
      catchError(() => {
        this.clearAuthData();
        return of(null);
      })
    );
  }

  getCurrentUser(): Observable<User | null> {
    return this.http.get<User>(`${environment.apiUrl}/auth/me`).pipe(
      tap(user => this.currentUserSignal.set(user)),
      catchError(() => {
        this.clearAuthData();
        return of(null);
      })
    );
  }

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

  private handleAuthSuccess(response: AuthResponse): void {
    this.setToken(response.token);
    this.setRefreshToken(response.refreshToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
    this.currentUserSignal.set(response.user);
    this.isLoadingSignal.set(false);
    this.router.navigate(['/dashboard']);
  }

  private handleAuthError(error: any): Observable<never> {
    this.isLoadingSignal.set(false);
    throw error;
  }

  private loadUserFromStorage(): void {
    const token = this.getToken();
    const userJson = localStorage.getItem(this.USER_KEY);

    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as User;
        this.currentUserSignal.set(user);
        this.getCurrentUser().subscribe();
      } catch {
        this.clearAuthData();
      }
    }
  }

  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSignal.set(null);
    this.isLoadingSignal.set(false);
    this.router.navigate(['/auth/login']);
  }
}



