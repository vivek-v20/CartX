import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { HomeComponent } from './features/products/components/home.component';
import { LoginComponent } from './features/auth/components/login.component';
import { RegisterComponent } from './features/auth/components/register.component';

/**
 * Application Routes
 * 
 * Using Angular's new standalone routing
 * Features:
 * - Lazy loading with loadComponent
 * - Route guards (authGuard, guestGuard)
 * - Clean route structure
 */
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home - E-Commerce'
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        component: LoginComponent,
        canActivate: [guestGuard],
        title: 'Login - E-Commerce'
      },
      {
        path: 'register',
        component: RegisterComponent,
        canActivate: [guestGuard],
        title: 'Register - E-Commerce'
      }
    ]
  },
  // Redirect to home for unknown routes
  {
    path: '**',
    redirectTo: ''
  }
];
