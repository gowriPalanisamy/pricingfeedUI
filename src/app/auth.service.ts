import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) {}

  hasRole(role: string): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.roles?.includes(role);
  }

  logout() {
    // 1. Remove the token
    localStorage.removeItem('token');
    
    // 2. Clear any local state (like isAdmin)
    // 3. Redirect to login
    this.router.navigate(['/login']);
  }

  // Helper to check if logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
  
}