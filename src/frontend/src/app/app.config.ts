import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

/**
 * Application Configuration
 * 
 * Angular's new standalone application config
 * Replaces app.module.ts in standalone apps
 * 
 * Providers configured here:
 * - Router with routes
 * - HttpClient with JWT interceptor
 * - Global error listeners
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    
    // HTTP Client with functional interceptor
    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};
