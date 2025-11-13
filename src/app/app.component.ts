import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
  <div class="container">
    <h1>Cart Explorer</h1>
    <nav style="margin-bottom:16px;">
      <a routerLink="/carts" class="view-btn">Go to Carts</a>
    </nav>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {}
