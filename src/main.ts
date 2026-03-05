
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { LoginComponent } from './app/login.component';
import { PricingComponent } from './app/pricing.component';
import { authInterceptor } from './app/auth.interceptor';
import { LogoutComponent } from './app/logout/logout.component';
import { errorInterceptor} from './app/error.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';
import { authGuard } from './app/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'pricing', component: PricingComponent,canActivate : [authGuard] },
  { path: 'logout', component: LogoutComponent }, 
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor,errorInterceptor])),
    provideAnimations()
  ]
});

