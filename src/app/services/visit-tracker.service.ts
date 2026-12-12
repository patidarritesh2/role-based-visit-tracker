import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { Visit } from '../models';

const VISITS_KEY = 'visits';

@Injectable({ providedIn: 'root' })
export class VisitTrackerService {
  private auth = inject(AuthService);

  private getAllVisits(): Visit[] {
    return JSON.parse(localStorage.getItem(VISITS_KEY) || '[]') as Visit[];
  }

  trackVisit(page: string): void {
    const user = this.auth.currentUser();
    if (!user || user.role !== 'member') return;

    const visits = this.getAllVisits();
    visits.push({ username: user.username, page, time: new Date().toISOString() });
    localStorage.setItem(VISITS_KEY, JSON.stringify(visits));
  }

  getSummary(): { username: string; count: number; times: string[] }[] {
    const visits = this.getAllVisits();
    return this.auth.getMembers().map((username) => {
      const mine = visits.filter((v) => v.username === username);
      return { username, count: mine.length, times: mine.map((v) => v.time) };
    });
  }
}
