import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

/**
 * Home Component
 * 
 * Simple landing page demonstrating:
 * - Reading from Auth Signals
 * - Conditional rendering with @if
 * - User data display
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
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
          <h1>Welcome to E-Commerce Learning Project</h1>
          <p class="hero-subtitle">
            A full-stack application built with Angular 21 & .NET 8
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
            <div class="hero-info">
              <h3>Project Features:</h3>
              <ul>
                <li>✅ JWT Authentication with Refresh Tokens</li>
                <li>✅ Angular 21 Standalone Components</li>
                <li>✅ Signals & Computed Signals</li>
                <li>✅ Functional Guards & Interceptors</li>
                <li>✅ .NET 8 Clean Architecture</li>
                <li>✅ Entity Framework Core</li>
                <li>✅ Docker & Docker Compose</li>
                <li>⏳ Shopping Cart (Coming Soon)</li>
                <li>⏳ Product Catalog (Coming Soon)</li>
                <li>⏳ Stripe Integration (Coming Soon)</li>
              </ul>
            </div>
          }
        </div>
      </div>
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
    
    .hero-info {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      padding: 32px;
      margin-top: 32px;
      text-align: left;
    }
    
    .hero-info h3 {
      margin: 0 0 16px 0;
      font-size: 24px;
    }
    
    .hero-info ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .hero-info li {
      padding: 8px 0;
      font-size: 16px;
    }
    
    .btn-primary, .btn-secondary, .btn-large {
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


