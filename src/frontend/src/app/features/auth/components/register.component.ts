import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

/**
 * Custom validator to check if passwords match
 */
function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  
  if (!password || !confirmPassword) {
    return null;
  }
  
  return password.value === confirmPassword.value ? null : { passwordMismatch: true };
}

/**
 * Register Component
 * 
 * Demonstrates:
 * - Custom form validators
 * - Password confirmation matching
 * - Complex form validation
 * - Error handling and display
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>Create Account</h1>
        <p class="subtitle">Sign up to get started</p>
        
        @if (errorMessage()) {
          <div class="error-message">
            {{ errorMessage() }}
          </div>
        }
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input 
                id="firstName"
                type="text" 
                formControlName="firstName"
                placeholder="First name"
                [class.error]="isFieldInvalid('firstName')"
              />
              @if (isFieldInvalid('firstName')) {
                <span class="field-error">First name is required</span>
              }
            </div>
            
            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input 
                id="lastName"
                type="text" 
                formControlName="lastName"
                placeholder="Last name"
                [class.error]="isFieldInvalid('lastName')"
              />
              @if (isFieldInvalid('lastName')) {
                <span class="field-error">Last name is required</span>
              }
            </div>
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              id="email"
              type="email" 
              formControlName="email"
              placeholder="Enter your email"
              [class.error]="isFieldInvalid('email')"
            />
            @if (isFieldInvalid('email')) {
              <span class="field-error">Valid email is required</span>
            }
          </div>
          
          <div class="form-group">
            <label for="phoneNumber">Phone Number (Optional)</label>
            <input 
              id="phoneNumber"
              type="tel" 
              formControlName="phoneNumber"
              placeholder="Enter your phone number"
            />
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input 
              id="password"
              type="password" 
              formControlName="password"
              placeholder="Create a password"
              [class.error]="isFieldInvalid('password')"
            />
            @if (isFieldInvalid('password')) {
              <span class="field-error">Password must be at least 6 characters</span>
            }
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input 
              id="confirmPassword"
              type="password" 
              formControlName="confirmPassword"
              placeholder="Confirm your password"
              [class.error]="isFieldInvalid('confirmPassword') || registerForm.hasError('passwordMismatch')"
            />
            @if (isFieldInvalid('confirmPassword')) {
              <span class="field-error">Please confirm your password</span>
            }
            @if (registerForm.hasError('passwordMismatch') && registerForm.get('confirmPassword')?.touched) {
              <span class="field-error">Passwords do not match</span>
            }
          </div>
          
          <button 
            type="submit" 
            class="btn-primary"
            [disabled]="isLoading() || registerForm.invalid"
          >
            @if (isLoading()) {
              <span>Creating account...</span>
            } @else {
              <span>Create Account</span>
            }
          </button>
        </form>
        
        <p class="auth-footer">
          Already have an account? 
          <a routerLink="/auth/login">Sign in</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }
    
    .auth-card {
      background: white;
      border-radius: 12px;
      padding: 40px;
      max-width: 500px;
      width: 100%;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    }
    
    h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      color: #333;
    }
    
    .subtitle {
      margin: 0 0 24px 0;
      color: #666;
      font-size: 14px;
    }
    
    .error-message {
      background: #fee;
      color: #c33;
      padding: 12px;
      border-radius: 6px;
      margin-bottom: 20px;
      font-size: 14px;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    
    .form-group {
      margin-bottom: 20px;
    }
    
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #333;
      font-size: 14px;
    }
    
    input {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 6px;
      font-size: 14px;
      transition: border-color 0.3s;
      box-sizing: border-box;
    }
    
    input:focus {
      outline: none;
      border-color: #667eea;
    }
    
    input.error {
      border-color: #c33;
    }
    
    .field-error {
      display: block;
      color: #c33;
      font-size: 12px;
      margin-top: 4px;
    }
    
    .btn-primary {
      width: 100%;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .btn-primary:hover:not(:disabled) {
      background: #5568d3;
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .auth-footer {
      margin-top: 24px;
      text-align: center;
      color: #666;
      font-size: 14px;
    }
    
    .auth-footer a {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }
    
    .auth-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  
  protected readonly errorMessage = signal<string>('');
  protected readonly isLoading = this.authService.isLoading;
  
  protected registerForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: [''],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: passwordMatchValidator });
  
  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }
  
  protected onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    
    this.errorMessage.set('');
    
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        console.log('Registration successful');
      },
      error: (error) => {
        const message = error.error?.message || error.error || 'Registration failed. Please try again.';
        this.errorMessage.set(message);
      }
    });
  }
}


