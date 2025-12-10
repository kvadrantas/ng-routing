import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-routing');

  router = inject(Router);
  goToProductPage() {
    this.router.navigateByUrl('/pages');
  }

  goToProductPageWithParams() {
    // Navigates to /pages/42/100
    // this.router.navigate(['pages', 42, 100]);

    // Navigates to /pages/42?limit=100
    this.router.navigate(['pages', 42], { queryParams: { limit: 100} })
  }

  SetLogedIn() {

  }
  
  SetLogedOut() {

  }

}
