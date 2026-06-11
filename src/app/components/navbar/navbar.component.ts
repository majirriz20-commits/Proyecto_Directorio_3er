import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg sticky-top" style="background:#1a1a2e; border-bottom:2px solid #6b2737;">
      <div class="container">
        <a class="navbar-brand fw-bold text-white d-flex align-items-center gap-2" routerLink="/">
          <i class="bi bi-shop" style="color:#e8ddd0; font-size:1.4rem;"></i>
          <span>Survivor <span style="color:#e8ddd0;">Student</span> Guide</span>
        </a>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <i class="bi bi-list" style="color:white; font-size:1.5rem;"></i>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto gap-1">
            <li class="nav-item">
              <a class="nav-link text-white px-3 py-2 rounded-3 d-flex align-items-center gap-2"
                routerLink="/directorio" routerLinkActive="active-nav">
                <i class="bi bi-grid"></i> Directorio
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white px-3 py-2 rounded-3 d-flex align-items-center gap-2"
                routerLink="/mapa" routerLinkActive="active-nav">
                <i class="bi bi-map"></i> Mapa
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white px-3 py-2 rounded-3 d-flex align-items-center gap-2"
                routerLink="/resenas" routerLinkActive="active-nav">
                <i class="bi bi-chat-left-text"></i> Reseñas
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .active-nav {
      background: #6b2737 !important;
      color: #e8ddd0 !important;
      font-weight: 600;
    }
  `]
})
export class NavbarComponent {}
