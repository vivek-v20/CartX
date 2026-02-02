import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { Address } from '../../../core/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-container">
      <div class="profile-grid">
        <section>
          <h2>Your Addresses</h2>

          @if (!addresses.length) {
            <p>No addresses yet. Add one using the form.</p>
          } @else {
            <div class="address-list">
              @for (address of addresses; track address.id) {
                <div class="address-card" (click)="edit(address)">
                  <h3>
                    {{ address.label || 'Address' }}
                    @if (address.isDefault) {
                      <span class="badge">Default</span>
                    }
                  </h3>
                  <p>
                    {{ address.street }}<br />
                    {{ address.city }}, {{ address.state }} {{ address.zipCode }}<br />
                    {{ address.country }}
                  </p>
                  <button class="delete" (click)="delete(address, $event)">Delete</button>
                </div>
              }
            </div>
          }
        </section>

        <section>
          <h2>{{ editing ? 'Edit Address' : 'Add Address' }}</h2>
          <form [formGroup]="form" (ngSubmit)="save()">
            <div class="form-group">
              <label>Label</label>
              <input type="text" formControlName="label" placeholder="Home, Work, etc." />
            </div>
            <div class="form-group">
              <label>Street</label>
              <input type="text" formControlName="street" required />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>City</label>
                <input type="text" formControlName="city" required />
              </div>
              <div class="form-group">
                <label>State</label>
                <input type="text" formControlName="state" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Zip Code</label>
                <input type="text" formControlName="zipCode" required />
              </div>
              <div class="form-group">
                <label>Country</label>
                <input type="text" formControlName="country" required />
              </div>
            </div>
            <div class="form-group checkbox">
              <label>
                <input type="checkbox" formControlName="isDefault" />
                Set as default address
              </label>
            </div>

            <button type="submit" class="btn-primary" [disabled]="form.invalid">
              {{ editing ? 'Update Address' : 'Add Address' }}
            </button>
          </form>
        </section>
      </div>
    </div>
  `,
  styles: [
    `
      .profile-container {
        padding: 24px;
      }

      .profile-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        gap: 24px;
      }

      h2 {
        margin-top: 0;
      }

      .address-list {
        display: grid;
        gap: 12px;
      }

      .address-card {
        padding: 12px;
        border-radius: 8px;
        background: #fafafa;
        cursor: pointer;
        position: relative;
      }

      .address-card .delete {
        position: absolute;
        top: 8px;
        right: 8px;
        border: 1px solid #ef4444;
        border-radius: 4px;
        padding: 4px 8px;
        background: white;
        color: #ef4444;
        cursor: pointer;
      }

      .badge {
        margin-left: 8px;
        padding: 2px 6px;
        border-radius: 999px;
        background: #22c55e;
        color: white;
        font-size: 11px;
      }

      form {
        padding: 16px;
        border-radius: 12px;
        background: #f7f7fb;
      }

      .form-group {
        margin-bottom: 12px;
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .form-group label {
        display: block;
        font-size: 13px;
        margin-bottom: 4px;
      }

      .form-group input[type='text'] {
        width: 100%;
        padding: 8px;
        border-radius: 6px;
        border: 1px solid #ddd;
        box-sizing: border-box;
      }

      .checkbox label {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .btn-primary {
        padding: 10px 16px;
        border-radius: 999px;
        border: none;
        background: #667eea;
        color: white;
        cursor: pointer;
      }

      @media (max-width: 900px) {
        .profile-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class ProfileComponent implements OnInit {
  private readonly profileService = inject(ProfileService);
  private readonly fb = inject(FormBuilder);

  protected addresses: Address[] = [];
  protected editing = false;
  protected editingId: number | null = null;

  protected form: FormGroup = this.fb.group({
    id: [0],
    label: [''],
    street: ['', [Validators.required]],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    zipCode: ['', [Validators.required]],
    country: ['', [Validators.required]],
    isDefault: [false]
  });

  ngOnInit(): void {
    this.loadAddresses();
  }

  protected edit(address: Address): void {
    this.editing = true;
    this.editingId = address.id;
    this.form.patchValue(address);
  }

  protected delete(address: Address, event: Event): void {
    event.stopPropagation();
    this.profileService.deleteAddress(address.id).subscribe(() => this.loadAddresses());
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as Address;
    // Ensure id is 0 when creating new
    value.id = this.editingId ?? 0;

    this.profileService.saveAddress(value).subscribe(() => {
      this.editing = false;
      this.editingId = null;
      this.form.reset({
        id: 0,
        label: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        isDefault: false
      });
      this.loadAddresses();
    });
  }

  private loadAddresses(): void {
    this.profileService.getAddresses().subscribe(addresses => (this.addresses = addresses));
  }
}

