import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Address } from '../models';

/**
 * Profile Service
 *
 * Simple service for user profile operations (addresses).
 */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);

  /**
   * Get all addresses for current user.
   */
  getAddresses(): Observable<Address[]> {
    return this.http.get<Address[]>(`${environment.apiUrl}/profile/addresses`);
  }

  /**
   * Create or update address.
   * When id is 0, a new address is created.
   */
  saveAddress(address: Address): Observable<Address> {
    return this.http.post<Address>(`${environment.apiUrl}/profile/addresses`, address);
  }

  /**
   * Delete address by id.
   */
  deleteAddress(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/profile/addresses/${id}`);
  }
}

