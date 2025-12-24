import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="auth-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .auth-content {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      justify-content: center;
      align-items: center;
      background-color: #f9f9f9;
      padding: 2rem;
    }
  `]
})
export class AuthLayoutComponent {}
