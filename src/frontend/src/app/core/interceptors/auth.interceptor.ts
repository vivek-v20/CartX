import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * JWT Authentication Interceptor (Functional Style)
 * 
 * Angular's new functional interceptors (Angular 15+)
 * Benefits over class-based interceptors:
 * - Simpler, more functional approach
 * - Better tree-shaking
 * - Easier to test
 * - Less boilerplate
 * 
 * WHAT IT DOES:
 * 1. Adds JWT token to Authorization header for all API requests
 * 2. Handles 401 (Unauthorized) errors
 * 3. Automatically refreshes expired tokens
 * 4. Retries failed requests with new token
 * 5. Logs out user if refresh fails
 * 
 * FLOW:
 * Request → Add JWT → API Call → 401 Error? → Refresh Token → Retry Request
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  // Get token from auth service
  const token = authService.getToken();
  
  // Skip token for auth endpoints (login, register)
  const isAuthEndpoint = req.url.includes('/auth/login') || 
                         req.url.includes('/auth/register') ||
                         req.url.includes('/auth/refresh');
  
  /**
   * Clone request and add Authorization header
   * WHY CLONE?
   * - HttpRequest is immutable (cannot be modified)
   * - We must clone and add headers to the cloned request
   */
  let authReq = req;
  
  if (token && !isAuthEndpoint) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  
  /**
   * Handle the request and catch errors
   * If we get 401 (Unauthorized), try to refresh token
   */
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      /**
       * Handle 401 Unauthorized errors
       * This usually means the JWT token has expired
       */
      if (error.status === 401 && !isAuthEndpoint) {
        // Try to refresh the token
        return authService.refreshToken().pipe(
          switchMap(response => {
            if (response && response.token) {
              // Token refreshed successfully - retry original request
              const newAuthReq = req.clone({
                setHeaders: {
                  Authorization: `Bearer ${response.token}`
                }
              });
              return next(newAuthReq);
            } else {
              // Refresh failed - logout user
              authService.logout();
              return throwError(() => error);
            }
          }),
          catchError(refreshError => {
            // Refresh failed - logout user
            authService.logout();
            return throwError(() => error);
          })
        );
      }
      
      // Not a 401 error or is an auth endpoint - pass through
      return throwError(() => error);
    })
  );
};


