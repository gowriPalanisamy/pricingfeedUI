
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule, 
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  // template: `
  // <div style="display:flex;justify-content:center;margin-top:80px">
  //   <mat-card style="width:360px">
  //     <h2>Login</h2>
  //     <mat-form-field style="width:100%">
  //       <input matInput placeholder="Username" [(ngModel)]="username">
  //     </mat-form-field>
  //     <mat-form-field style="width:100%">
  //       <input matInput type="password" placeholder="Password" [(ngModel)]="password">
  //     </mat-form-field>
  //     <button mat-raised-button color="primary" style="width:100%" (click)="login()">Login</button>
  //   </mat-card>
  // </div>
  // `
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username=''; 
  password='';
  isLoading=false;

  constructor(
    private http:HttpClient,
    private router:Router,
    private snackBar: MatSnackBar
  ){}
  
  login() {
    if (!this.username.trim() || !this.password.trim()) {
      this.showMessage('Please enter both username and password');
      return;
    }

    this.isLoading = true;
    
    this.http.post<any>('http://localhost:8081/v1/api/auth/login',
     {
      username:this.username.trim(),
      password:this.password
    }).subscribe({
      next: (r) => {
        localStorage.setItem('token', r.token);
        
        // Use then/catch to find the hidden error
        this.router.navigate(['/pricing'])
          .then(navigated => {
            if (!navigated) console.error('Navigation rejected. Check your routes!');
          })
          .catch(err => console.error('Navigation Error:', err));
      },
      error: (err) => {
        this.isLoading = false;
        const errorMsg = err.status === 401 ? 'Invalid credentials' : 'Invalid credentials';
        this.showMessage(errorMsg);
      }
    });
  }

  private showMessage(msg: string) {
    this.snackBar.open(msg, 'Close', {
      duration: 4000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }
}
