import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';
import { VisitTrackerService } from './services/visit-tracker.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    @if (auth.isLoggedIn()) {
      <nav>
        <a routerLink="/home">Home</a>
        @if (auth.isAdmin()) {
          <a routerLink="/summary">Summary</a>
        }
        <span class="spacer"></span>
        <span>{{ auth.currentUser()?.username }}</span>
        <button (click)="logout()">Logout</button>
      </nav>
    }
    <router-outlet />
  `,
})
export class App {
  protected auth = inject(AuthService);
  private router = inject(Router);
  private tracker = inject(VisitTrackerService);

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        if (e.urlAfterRedirects !== '/login') {
          this.tracker.trackVisit(e.urlAfterRedirects);
        }
      });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
