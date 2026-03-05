import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MatCard } from "@angular/material/card";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'logout',
  standalone: true,
  imports: [MatCard,MatProgressSpinnerModule],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // 1. Clear the token
    this.authService.logout();

    // 2. Wait 1.5 seconds so the user sees the message (Optional)
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 1500);
  }
}
