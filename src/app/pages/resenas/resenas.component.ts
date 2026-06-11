import { Component, signal, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RestaurantesService } from '../../services/restaurantes.service';

@Component({
  selector: 'app-resenas',
  imports: [FormsModule, RouterLink],
  styles: [`
    .resena-card { background:white; border:1px solid #e8ddd0; border-radius:12px; padding:16px; }
    .star-filled { color:#6b2737; }
    .star-empty { color:#ddd; }
    .seccion-titulo { font-size:1rem; font-weight:700; color:#1a1a2e; border-left:3px solid #6b2737; padding-left:10px; margin-bottom:16px; }
  `],
  template: `
    <div style="background:#f5f5f5; min-height:100vh; padding-top:1px;">
      <div class="py-4 text-white text-center"
        style="background:linear-gradient(135deg, #1a1a2e, #6b2737);">
        <i class="bi bi-chat-left-text" style="font-size:2.5rem; color:#e8ddd0;"></i>
        <h1 class="display-5 fw-bold mt-2">Reseñas de Estudiantes</h1>
        <p style="opacity:.75;" class="mb-0">Opiniones reales de la comunidad lasallista</p>
      </div>

      <div class="container py-4">
        @for (r of svc.restaurantes(); track r.id) {
          @if (r.resenas.length > 0) {
            <div class="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
              <div class="d-flex align-items-center gap-3 p-3"
                style="background:white; border-bottom:1px solid #e8ddd0;">
                <img [src]="r.imagen" [alt]="r.nombre"
                  style="width:56px; height:56px; border-radius:12px; object-fit:cover;">
                <div>
                  <div class="fw-bold" style="color:#1a1a2e;">{{ r.nombre }}</div>
                  <div class="small text-muted">
                    <i class="bi bi-tag me-1"></i>{{ r.tipo }}
                    <span class="mx-1">·</span>
                    <i class="bi bi-currency-dollar"></i>{{ r.precio }}
                    <span class="mx-1">·</span>
                    <i class="bi bi-person-walking me-1"></i>{{ r.distancia }}
                  </div>
                </div>
                <div class="ms-auto d-flex gap-2 align-items-center">
                  <span class="badge rounded-pill"
                    style="background:#6b2737; color:#e8ddd0;">
                    {{ r.resenas.length }} reseña{{ r.resenas.length > 1 ? 's' : '' }}
                  </span>
                  <a [routerLink]="['/restaurante', r.id]"
                    class="btn btn-sm fw-semibold"
                    style="background:#1a1a2e; color:#e8ddd0; border-radius:8px;">
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div class="p-3 d-flex flex-column gap-3" style="background:#fafafa;">
                @for (res of r.resenas; track res.id) {
                  <div class="resena-card">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                      <div class="fw-semibold small" style="color:#1a1a2e;">
                        <i class="bi bi-person-circle me-1"></i>{{ res.usuario }}
                      </div>
                      <div>
                        @for (i of rango(5); track i) {
                          <i class="bi bi-star-fill"
                            [class.star-filled]="i < res.calificacion"
                            [class.star-empty]="i >= res.calificacion"
                            style="font-size:.8rem;"></i>
                        }
                      </div>
                    </div>
                    <p style="color:#444; margin:0; font-size:.9rem;">"{{ res.comentario }}"</p>
                    <div style="font-size:.75rem; color:#aaa; margin-top:6px;">
                      <i class="bi bi-calendar3 me-1"></i>{{ res.fecha }}
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class ResenasComponent implements OnInit {
  svc = inject(RestaurantesService);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        setTimeout(() => {
          const el = document.getElementById('restaurante-' + params['id']);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }

  rango(n: number) { return Array.from({ length: n }, (_, i) => i); }
}
