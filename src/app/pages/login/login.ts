import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <div class="card">
      <h2>Login</h2>
      <input [(ngModel)]="username" placeholder="Username" />
      <input [(ngModel)]="password" type="password" placeholder="Password" />
      @if (error()) {
        <p class="error">{{ error() }}</p>
      }
      <button (click)="login()">Login</button>
    </div>
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = signal('');
  password = signal('');
  error = signal('');

  constructor() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  login(): void {
    if (this.auth.login(this.username().trim(), this.password())) {
      this.router.navigate(['/home']);
    } else {
      this.error.set('Invalid username or password');
    }
  }
}
