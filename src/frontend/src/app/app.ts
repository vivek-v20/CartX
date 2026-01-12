import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Root App Component
 * 
 * Standalone root component with minimal responsibility:
 * - Provides router outlet for navigation
 * - No global state (managed by services)
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  styles: []
})
export class App {}
