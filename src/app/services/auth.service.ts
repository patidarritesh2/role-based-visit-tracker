import { Injectable, computed, signal } from '@angular/core';
import { Role, SessionUser, User } from '../models';

const ROLES_KEY = 'roles';
const USERS_KEY = 'users';
const SESSION_KEY = 'currentUser';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly user = signal<SessionUser | null>(this.readSession());

  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');

  constructor() {
    this.seedData();
  }

  private seedData(): void {
    if (!localStorage.getItem(ROLES_KEY)) {
      const roles: Role[] = ['admin', 'member'];
      localStorage.setItem(ROLES_KEY, JSON.stringify(roles));
    }
    if (!localStorage.getItem(USERS_KEY)) {
      const users: User[] = [
        { username: 'user1@localhost', password: 'user1@12345678', role: 'member' },
        { username: 'user2@localhost', password: 'user2@12345678', role: 'member' },
        { username: 'admin1@localhost', password: 'admin1@87651234', role: 'admin' },
      ];
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }

  private readSession(): SessionUser | null {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? (JSON.parse(data) as SessionUser) : null;
  }

  private getUsers(): User[] {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
  }

  login(username: string, password: string): boolean {
    const found = this.getUsers().find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return false;

    const session: SessionUser = { username: found.username, role: found.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    this.user.set(session);
    return true;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.user.set(null);
  }

  getMembers(): string[] {
    return this.getUsers()
      .filter((u) => u.role === 'member')
      .map((u) => u.username);
  }
}
