import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  template: `
    <div class="card">
      <h2>Home</h2>
      <p>Welcome, <b>{{ user()?.username }}</b></p>
      <p>Your role: <b>{{ user()?.role }}</b></p>
    </div>
  `,
})
export class Home {
  user = inject(AuthService).currentUser;
}
