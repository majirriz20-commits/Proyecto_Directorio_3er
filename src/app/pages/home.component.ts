import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="d-flex align-items-center justify-content-center text-white text-center"
      style="min-height:90vh; background:linear-gradient(135deg, #1a1a2e 0%, #2d1b25 50%, #6b2737 100%);">
      <div class="container">
        <i class="bi bi-shop" style="font-size:5rem; color:#e8ddd0;"></i>
        <h1 class="display-3 fw-bold mb-3 mt-3">
          Survivor <span style="color:#e8ddd0;">Student</span> Guide
        </h1>
        <p class="lead mb-5" style="opacity:.8; max-width:600px; margin:auto;">
          Encuentra los mejores lugares para comer cerca de La Salle Bajío Campus Campestre.
          Precios reales, horarios actualizados y reseñas de estudiantes.
        </p>
        <div class="d-flex flex-wrap justify-content-center gap-3">
          <a routerLink="/directorio" class="btn btn-lg px-4 py-3 fw-semibold"
            style="background:#e8ddd0; color:#1a1a2e; border-radius:12px;">
            <i class="bi bi-grid me-2"></i>Ver Directorio
          </a>
          <a routerLink="/mapa" class="btn btn-lg px-4 py-3 fw-semibold"
            style="background:transparent; color:#e8ddd0; border:2px solid #e8ddd0; border-radius:12px;">
            <i class="bi bi-map me-2"></i>Abrir Mapa
          </a>
          <a routerLink="/resenas" class="btn btn-lg px-4 py-3 fw-semibold"
            style="background:transparent; color:#e8ddd0; border:2px solid #e8ddd0; border-radius:12px;">
            <i class="bi bi-chat-left-text me-2"></i>Ver Reseñas
          </a>
        </div>
        <div class="row mt-5 g-4 justify-content-center">
          <div class="col-auto">
            <div class="p-4 rounded-4" style="background:rgba(255,255,255,0.07); min-width:160px;">
              <i class="bi bi-shop" style="font-size:2rem; color:#e8ddd0;"></i>
              <div class="fs-2 fw-bold mt-2" style="color:#e8ddd0;">12+</div>
              <div style="opacity:.7;">Lugares registrados</div>
            </div>
          </div>
          <div class="col-auto">
            <div class="p-4 rounded-4" style="background:rgba(255,255,255,0.07); min-width:160px;">
              <i class="bi bi-star-fill" style="font-size:2rem; color:#e8ddd0;"></i>
              <div class="fs-2 fw-bold mt-2" style="color:#e8ddd0;">4.6</div>
              <div style="opacity:.7;">Calificación promedio</div>
            </div>
          </div>
          <div class="col-auto">
            <div class="p-4 rounded-4" style="background:rgba(255,255,255,0.07); min-width:160px;">
              <i class="bi bi-currency-dollar" style="font-size:2rem; color:#e8ddd0;"></i>
              <div class="fs-2 fw-bold mt-2" style="color:#e8ddd0;">$–$$$</div>
              <div style="opacity:.7;">Para todos los bolsillos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {}
