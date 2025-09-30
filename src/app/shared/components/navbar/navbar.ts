import { Component, inject } from '@angular/core';
import { routes } from '../../../app.routes';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  router = inject(Router);
  title = inject(Title);

  protected links = routes
    .map((route) => ({ title: route.title, path: route.path }))
    .filter((link) => link.title && link.path && link.path !== '**');

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentRoute = this.router.routerState.snapshot.root.firstChild;
        if (currentRoute) {
          const pageTitle = currentRoute.data['title'] || 'No Title';
          this.title.setTitle(pageTitle);
        }
      }
    });
  }
}
