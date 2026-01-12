import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Authentication Guard (Functional Style)
 * 
 * Angular's new functional guards (Angular 15+)
 * Benefits over class-based guards:
 * - Simpler functional approach
 * - Better composability
 * - Less boilerplate
 * - Tree-shakeable
 * 
 * WHAT IT DOES:
 * - Protects routes that require authentication
 * - Redirects to login if user is not authenticated
 * - Uses Angular Signals to check auth state
 * 
 * USAGE in routes:
 * {
 *   path: 'dashboard',
 *   component: DashboardComponent,
 *   canActivate: [authGuard]
 * }
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  /**
   * Check if user is authenticated
   * Uses computed signal from AuthService
   */
  if (authService.isAuthenticated()) {
    return true; // User is authenticated - allow access
  }
  
  /**
   * User not authenticated - redirect to login
   * Store the attempted URL for redirecting after login
   */
  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url }
  });
};

/**
 * Admin Guard - Protects admin-only routes
 * 
 * USAGE:
 * {
 *   path: 'admin',
 *   component: AdminComponent,
 *   canActivate: [adminGuard]
 * }
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  /**
   * Check if user is authenticated AND has admin role
   */
  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true; // User is admin - allow access
  }
  
  /**
   * User is not admin - redirect to home or login
   */
  if (authService.isAuthenticated()) {
    // Authenticated but not admin - redirect to home
    return router.createUrlTree(['/']);
  } else {
    // Not authenticated - redirect to login
    return router.createUrlTree(['/auth/login']);
  }
};

/**
 * Guest Guard - Prevents authenticated users from accessing auth pages
 * 
 * USAGE:
 * {
 *   path: 'login',
 *   component: LoginComponent,
 *   canActivate: [guestGuard]
 * }
 */
export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  /**
   * If user is already authenticated, redirect to home
   * This prevents logged-in users from seeing login/register pages
   */
  if (authService.isAuthenticated()) {
    return router.createUrlTree(['/']);
  }
  
  return true; // User not authenticated - allow access to auth pages
};


