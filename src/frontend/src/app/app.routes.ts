import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { HomeComponent } from './features/products/components/home.component';
import { LoginComponent } from './features/auth/components/login.component';
import { RegisterComponent } from './features/auth/components/register.component';
import { ProductListComponent } from './features/products/components/product-list.component';
import { CartComponent } from './features/cart/components/cart.component';
import { ProfileComponent } from './features/profile/components/profile.component';
import { DashboardComponent } from './features/dashboard/components/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home - E-Commerce'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    title: 'Dashboard - E-Commerce'
  },
  {
    path: 'products',
    component: ProductListComponent,
    title: 'Products - E-Commerce'
  },
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [authGuard],
    title: 'Cart - E-Commerce'
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard],
    title: 'Profile - E-Commerce'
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
  {
    path: '**',
    redirectTo: ''
  }
];
