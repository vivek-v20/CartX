import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ProductListComponent } from './product-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductListComponent],
  template: `
    <div class="home-container">
      <nav class="navbar">
        <div class="nav-content">
          <h2>E-Commerce App</h2>
          <div class="nav-actions">
            @if (authService.isAuthenticated()) {
              <div class="user-info">
                <span>Welcome, {{ authService.userDisplayName() }}</span>
                @if (authService.isAdmin()) {
                  <span class="badge">Admin</span>
                }
                <a routerLink="/dashboard" class="btn-secondary">Dashboard</a>
                <button class="btn-secondary" (click)="logout()">Logout</button>
              </div>
            } @else {
              <button class="btn-primary" (click)="navigateToLogin()">Login</button>
            }
          </div>
        </div>
      </nav>

      <div class="hero">
        <div class="hero-content">
          <h1>Welcome to Our Store</h1>
          <p class="hero-subtitle">
            Discover amazing products at great prices
          </p>

          @if (!authService.isAuthenticated()) {
            <div class="hero-actions">
              <button class="btn-large btn-primary" (click)="navigateToRegister()">
                Get Started
              </button>
              <button class="btn-large btn-secondary" (click)="navigateToLogin()">
                Sign In
              </button>
            </div>
          } @else {
            <div class="hero-actions">
              <a routerLink="/products" class="btn-large btn-primary">Shop Now</a>
              <a routerLink="/dashboard" class="btn-large btn-secondary">My Dashboard</a>
            </div>
          }
        </div>
      </div>

      <section class="catalog-section">
        <div class="catalog-header-bar">
          <h2>Browse Products</h2>
          <div class="catalog-links">
            <a routerLink="/products">View All</a>
            @if (authService.isAuthenticated()) {
              <a routerLink="/cart">My Cart</a>
              <a routerLink="/dashboard">Dashboard</a>
            }
          </div>
        </div>
        <app-product-list />
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .navbar {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 16px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .nav-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .navbar h2 {
      margin: 0;
      color: white;
      font-size: 24px;
    }
    
    .nav-actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }
    
    .user-info {
      display: flex;
      align-items: center;
      gap: 12px;
      color: white;
    }
    
    .badge {
      background: #ffd700;
      color: #333;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
    }
    
    .hero {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - 80px);
      padding: 40px 20px;
    }
    
    .hero-content {
      max-width: 800px;
      text-align: center;
      color: white;
    }
    
    h1 {
      font-size: 48px;
      margin: 0 0 16px 0;
      font-weight: 700;
    }
    
    .hero-subtitle {
      font-size: 20px;
      margin: 0 0 32px 0;
      opacity: 0.9;
    }
    
    .hero-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
    }

    .btn-primary, .btn-secondary, .btn-large {
      text-decoration: none;
      padding: 12px 24px;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s;
    }
    
    .btn-large {
      padding: 16px 32px;
      font-size: 18px;
    }
    
    .btn-primary {
      background: white;
      color: #667eea;
    }
    
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
    
    .btn-secondary {
      background: transparent;
      color: white;
      border: 2px solid white;
    }
    
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .catalog-section {
      background: #f3f4f6;
      padding: 24px 20px 40px;
    }

    .catalog-header-bar {
      max-width: 1200px;
      margin: 0 auto 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #111827;
    }

    .catalog-links {
      display: flex;
      gap: 12px;
    }

    .catalog-links a {
      font-size: 14px;
      color: #2563eb;
      text-decoration: none;
    }

    .catalog-links a:hover {
      text-decoration: underline;
    }
  `]
})
export class HomeComponent {
  protected readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  
  protected navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }
  
  protected navigateToRegister(): void {
    this.router.navigate(['/auth/register']);
  }
  
  protected logout(): void {
    this.authService.logout();
  }
}



