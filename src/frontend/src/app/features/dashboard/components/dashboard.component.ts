import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1>Welcome, {{ authService.userDisplayName() }}</h1>
        <p class="role-badge" [class.admin]="authService.isAdmin()">
          {{ authService.isAdmin() ? 'Administrator' : 'Customer' }}
        </p>
      </div>

      @if (authService.isAdmin()) {
        <!-- Admin Dashboard -->
        <div class="dashboard-grid">
          <section class="dashboard-section">
            <h2>Admin Panel</h2>
            <div class="quick-actions">
              <a routerLink="/admin/products" class="action-card">
                <div class="action-icon">📦</div>
                <div class="action-content">
                  <h3>Manage Products</h3>
                  <p>Add, edit, or remove products</p>
                </div>
              </a>
              <a routerLink="/admin/orders" class="action-card">
                <div class="action-icon">📋</div>
                <div class="action-content">
                  <h3>Manage Orders</h3>
                  <p>View and process orders</p>
                </div>
              </a>
              <a routerLink="/admin/users" class="action-card">
                <div class="action-icon">👥</div>
                <div class="action-content">
                  <h3>Manage Users</h3>
                  <p>View and manage user accounts</p>
                </div>
              </a>
              <a routerLink="/admin/categories" class="action-card">
                <div class="action-icon">🏷️</div>
                <div class="action-content">
                  <h3>Categories</h3>
                  <p>Manage product categories</p>
                </div>
              </a>
            </div>
          </section>

          <section class="dashboard-section">
            <h2>Quick Stats</h2>
            <div class="stats-grid">
              <div class="stat-card">
                <span class="stat-value">--</span>
                <span class="stat-label">Total Orders</span>
              </div>
              <div class="stat-card">
                <span class="stat-value">--</span>
                <span class="stat-label">Products</span>
              </div>
              <div class="stat-card">
                <span class="stat-value">--</span>
                <span class="stat-label">Users</span>
              </div>
              <div class="stat-card">
                <span class="stat-value">--</span>
                <span class="stat-label">Revenue</span>
              </div>
            </div>
          </section>
        </div>
      } @else {
        <!-- Customer Dashboard -->
        <div class="dashboard-grid">
          <section class="dashboard-section">
            <h2>Quick Actions</h2>
            <div class="quick-actions">
              <a routerLink="/products" class="action-card">
                <div class="action-icon">🛍️</div>
                <div class="action-content">
                  <h3>Browse Products</h3>
                  <p>Explore our catalog</p>
                </div>
              </a>
              <a routerLink="/cart" class="action-card">
                <div class="action-icon">🛒</div>
                <div class="action-content">
                  <h3>My Cart</h3>
                  <p>View items in your cart</p>
                </div>
              </a>
              <a routerLink="/orders" class="action-card">
                <div class="action-icon">📦</div>
                <div class="action-content">
                  <h3>My Orders</h3>
                  <p>Track your orders</p>
                </div>
              </a>
              <a routerLink="/profile" class="action-card">
                <div class="action-icon">👤</div>
                <div class="action-content">
                  <h3>My Profile</h3>
                  <p>Manage addresses and settings</p>
                </div>
              </a>
            </div>
          </section>

          <section class="dashboard-section">
            <h2>Account Overview</h2>
            <div class="account-info">
              <div class="info-row">
                <span class="info-label">Email</span>
                <span class="info-value">{{ authService.currentUser()?.email }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Member Since</span>
                <span class="info-value">--</span>
              </div>
            </div>
          </section>
        </div>
      }
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-header {
      margin-bottom: 32px;
    }

    .dashboard-header h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      color: #1f2937;
    }

    .role-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      background: #e5e7eb;
      color: #4b5563;
      font-size: 14px;
      font-weight: 500;
      margin: 0;
    }

    .role-badge.admin {
      background: #fef3c7;
      color: #92400e;
    }

    .dashboard-grid {
      display: grid;
      gap: 24px;
    }

    .dashboard-section {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .dashboard-section h2 {
      margin: 0 0 16px 0;
      font-size: 18px;
      color: #374151;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
    }

    .action-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      background: #f9fafb;
      border-radius: 8px;
      text-decoration: none;
      color: inherit;
      transition: all 0.2s;
      border: 1px solid transparent;
    }

    .action-card:hover {
      background: #f3f4f6;
      border-color: #667eea;
      transform: translateY(-2px);
    }

    .action-icon {
      font-size: 32px;
      line-height: 1;
    }

    .action-content h3 {
      margin: 0 0 4px 0;
      font-size: 16px;
      color: #1f2937;
    }

    .action-content p {
      margin: 0;
      font-size: 13px;
      color: #6b7280;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 16px;
    }

    .stat-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px;
      background: #f9fafb;
      border-radius: 8px;
      text-align: center;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 600;
      color: #667eea;
    }

    .stat-label {
      font-size: 13px;
      color: #6b7280;
      margin-top: 4px;
    }

    .account-info {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 12px;
      background: #f9fafb;
      border-radius: 6px;
    }

    .info-label {
      font-size: 14px;
      color: #6b7280;
    }

    .info-value {
      font-size: 14px;
      color: #1f2937;
      font-weight: 500;
    }

    @media (max-width: 640px) {
      .quick-actions {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  protected readonly authService = inject(AuthService);
}
