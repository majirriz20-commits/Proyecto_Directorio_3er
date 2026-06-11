import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RestaurantesService } from '../../services/restaurantes.service';
import { GeolocationService } from '../../services/geolocation';
import { Restaurante } from '../../models/restaurant.model';

@Component({
  selector: 'app-detalle',
  imports: [RouterLink, FormsModule],
  styles: [`
    .hero-img {
      height: 280px;
      object-fit: cover;
      width: 100%;
    }
    .badge-precio {
      background: #6b2737;
      color: #e8ddd0;
      font-size: .85rem;
      padding: 4px 12px;
      border-radius: 20px;
    }
    .badge-tipo {
      background: #e8ddd0;
      color: #6b2737;
      font-size: .85rem;
      padding: 4px 12px;
      border-radius: 20px;
    }
    .info-card {
      background: #f5f5f5;
      border-radius: 12px;
      padding: 16px;
    }
    .info-card-geo {
      background: #eaf4fb;
      border-radius: 12px;
      padding: 16px;
      border: 1.5px solid #b6d8f0;
    }
    .info-label {
      font-size: .75rem;
      text-transform: uppercase;
      letter-spacing: .05em;
      color: #888;
      margin-bottom: 4px;
    }
    .info-value {
      font-size: .95rem;
      color: #2d2d2d;
      font-weight: 500;
    }
    .resena-card {
  background: white;
  border: 1px solid #e8ddd0;
  border-left: 4px solid #6b2737;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(107,39,55,.08);
}
    .star-filled { color: #6b2737; }
    .star-empty { color: #ddd; }
    .btn-vino {
      background: #6b2737;
      color: #e8ddd0;
      border: none;
      border-radius: 10px;
      padding: 10px 24px;
      font-weight: 600;
    }
    .btn-vino:hover { background: #4e1d28; color: #e8ddd0; }
    .btn-outline-vino {
      background: transparent;
      color: #6b2737;
      border: 1.5px solid #6b2737;
      border-radius: 10px;
      padding: 10px 24px;
      font-weight: 600;
    }
    .btn-outline-vino:hover { background: #6b2737; color: #e8ddd0; }
    .btn-geo {
      background: #1a6fa8;
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 8px 18px;
      font-size: .85rem;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-geo:hover { background: #145a87; }
    .btn-geo:disabled { background: #aaa; cursor: not-allowed; }
    .seccion-titulo {
      font-size: 1rem;
      font-weight: 700;
      color: #1a1a2e;
      border-left: 3px solid #6b2737;
      padding-left: 10px;
      margin-bottom: 16px;
    }
    .form-agregar {
      background: #faf8f6;
      border: 1px solid #e8ddd0;
      border-radius: 16px;
      padding: 24px;
    }
    .estrella-seleccion {
      font-size: 1.8rem;
      cursor: pointer;
      color: #ddd;
      transition: color .15s;
    }
    .estrella-seleccion.activa { color: #6b2737; }
  `],
  template: `
    @if (restaurante()) {
      <div style="background:#f5f5f5; min-height:100vh;">

        <!-- Hero -->
        <div style="position:relative;">
          <img [src]="restaurante()!.imagen" [alt]="restaurante()!.nombre" class="hero-img">
          <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(26,26,46,.7) 0%, transparent 60%);"></div>
          <div style="position:absolute; bottom:0; left:0; padding:24px;">
            <div class="d-flex gap-2 mb-2">
              <span class="badge-tipo">{{ restaurante()!.tipo }}</span>
              <span class="badge-precio">{{ restaurante()!.precio }}</span>
            </div>
            <h1 style="color:white; font-size:1.8rem; font-weight:700; margin:0;">{{ restaurante()!.nombre }}</h1>
          </div>
          <a routerLink="/directorio"
            style="position:absolute; top:16px; left:16px; background:rgba(255,255,255,.15); backdrop-filter:blur(4px); border:1px solid rgba(255,255,255,.3); color:white; border-radius:8px; padding:6px 14px; text-decoration:none; font-size:.9rem;">
            <i class="bi bi-arrow-left me-1"></i> Volver
          </a>
        </div>

        <div class="container py-4" style="max-width:800px;">

          <!-- Info grid -->
          <div class="row g-3 mb-4">
            <div class="col-6 col-md-3">
              <div class="info-card">
                <div class="info-label"><i class="bi bi-clock me-1"></i>Horario</div>
                <div class="info-value">{{ restaurante()!.horario }}</div>
              </div>
            </div>

            <!-- Distancia: muestra real si hay ubicación, o la estática si no -->
            <div class="col-6 col-md-3">
              @if (distanciaInfo()) {
                <div class="info-card-geo">
                  <div class="info-label" style="color:#1a6fa8;">
                    <i class="bi bi-geo-alt-fill me-1"></i>Desde tu ubicación
                  </div>
                  <div class="info-value" style="color:#1a6fa8;">
                    {{ distanciaInfo()!.textoDistancia }}
                  </div>
                  <div style="font-size:.78rem; color:#1a6fa8; margin-top:2px;">
                    🚶 {{ distanciaInfo()!.textoTiempo }}
                  </div>
                </div>
              } @else {
                <div class="info-card">
  <div class="info-label"><i class="bi bi-star me-1"></i>Calificación</div>
  @if (restaurante()!.resenas.length > 0) {
    <div class="info-value" style="color:#e67e22;">
      ★ {{ svc.calcularPromedio(restaurante()!.resenas).toFixed(1) }}
    </div>
    <div style="font-size:.75rem; color:#888; margin-top:2px;">
      {{ restaurante()!.resenas.length }} reseña{{ restaurante()!.resenas.length > 1 ? 's' : '' }}
    </div>
  } @else {
    <div class="info-value text-muted">Sin reseñas</div>
  }
</div>
              }
            </div>

            <div class="col-6 col-md-3">
              <div class="info-card">
                <div class="info-label"><i class="bi bi-currency-dollar me-1"></i>Precio</div>
                <div class="info-value">{{ restaurante()!.precio === '$' ? 'Económico' : restaurante()!.precio === '$$' ? 'Moderado' : 'Premium' }}</div>
              </div>
            </div>
            <div class="col-6 col-md-3">
              <div class="info-card">
                <div class="info-label"><i class="bi bi-star me-1"></i>Reseñas</div>
                <div class="info-value">{{ restaurante()!.resenas.length }} comentarios</div>
              </div>
            </div>
          </div>

          <!-- Tarjeta de geolocalización -->
          <div class="mb-4 p-3 rounded-3" style="background:white; border:1px solid #b6d8f0;">
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
              <div>
                <div class="fw-semibold" style="color:#1a1a2e; font-size:.95rem;">
                  <i class="bi bi-geo-alt me-1" style="color:#1a6fa8;"></i>
                  Distancia desde tu ubicación actual
                </div>
                @if (!geo.ubicacion()) {
                  <div class="text-muted small mt-1">
                    Activa tu ubicación para ver la distancia y tiempo real a pie.
                  </div>
                }
                @if (geo.error()) {
                  <div class="small mt-1" style="color:#c0392b;">
                    <i class="bi bi-exclamation-circle me-1"></i>{{ geo.error() }}
                  </div>
                }
                @if (distanciaInfo()) {
                  <div class="mt-1" style="color:#1a6fa8; font-size:.9rem;">
                    📍 <strong>{{ distanciaInfo()!.textoDistancia }}</strong> —
                    🚶 <strong>{{ distanciaInfo()!.textoTiempo }}</strong>
                  </div>
                }
              </div>
              <button class="btn-geo"
                (click)="solicitarUbicacion()"
                [disabled]="geo.cargando()">
                @if (geo.cargando()) {
                  <span class="spinner-border spinner-border-sm me-1"></span> Obteniendo...
                } @else if (geo.ubicacion()) {
                  <i class="bi bi-arrow-clockwise me-1"></i> Actualizar ubicación
                } @else {
                  <i class="bi bi-geo-alt me-1"></i> Activar ubicación
                }
              </button>
            </div>
          </div>

          <!-- Descripción -->
          <div class="mb-4 p-3 rounded-3" style="background:white; border:1px solid #e8ddd0;">
            <p style="color:#2d2d2d; margin:0;">{{ restaurante()!.descripcion }}</p>
          </div>

          <!-- Reseñas existentes -->
<div class="mb-4">
  <div class="p-3 rounded-3 mb-3" style="background:linear-gradient(135deg, #1a1a2e, #6b2737);">
    <div class="d-flex align-items-center justify-content-between">
      <div>
        <div class="fw-bold text-white" style="font-size:1rem;">
          <i class="bi bi-chat-left-text me-2" style="color:#e8ddd0;"></i>
          Comentarios de Estudiantes
        </div>
        <div style="color:#e8ddd0; font-size:.8rem; opacity:.8; margin-top:2px;">
          Opiniones reales de la comunidad lasallista
        </div>
      </div>
      @if (restaurante()!.resenas.length > 0) {
        <div class="text-center">
          <div style="color:#e8ddd0; font-size:1.5rem; font-weight:700; line-height:1;">
            ★ {{ svc.calcularPromedio(restaurante()!.resenas).toFixed(1) }}
          </div>
          <div style="color:#e8ddd0; font-size:.75rem; opacity:.8;">
            {{ restaurante()!.resenas.length }} reseña{{ restaurante()!.resenas.length > 1 ? 's' : '' }}
          </div>
        </div>
      }
    </div>
  </div>
            @if (restaurante()!.resenas.length === 0) {
              <p class="text-muted small">Aún no hay comentarios. ¡Sé el primero!</p>
            }
            <div class="d-flex flex-column gap-3">
              @for (res of restaurante()!.resenas; track res.id) {
                <div class="resena-card">
                  <div class="d-flex justify-content-between align-items-start mb-2">
                    <div class="fw-semibold" style="color:#1a1a2e;">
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
                  <div style="font-size:.75rem; color:#aaa; margin-top:6px;">{{ res.fecha }}</div>
                </div>
              }
            </div>
          </div>

          <!-- Formulario agregar reseña -->
          <div class="form-agregar">
            <div class="seccion-titulo">
              <i class="bi bi-pencil-square me-2"></i>Agregar reseña
            </div>

            <div class="mb-3">
              <label class="form-label small fw-semibold" style="color:#2d2d2d;">Tu nombre / alias *</label>
              <input type="text" class="form-control rounded-3"
                placeholder="Ej: Karla M., Estudiante ISC..."
                [(ngModel)]="nuevoUsuario" maxlength="40"
                style="border-color:#e8ddd0;">
              @if (mostrarErrores && !nuevoUsuario.trim()) {
                <div class="text-danger small mt-1">El nombre no puede estar vacío.</div>
              }
            </div>

            <div class="mb-3">
              <label class="form-label small fw-semibold" style="color:#2d2d2d;">Calificación *</label>
              <div class="d-flex gap-1">
                @for (i of rango(5); track i) {
                  <i class="bi bi-star-fill estrella-seleccion"
                    [class.activa]="i < nuevaCalificacion"
                    (click)="nuevaCalificacion = i + 1"></i>
                }
              </div>
              @if (mostrarErrores && nuevaCalificacion === 0) {
                <div class="text-danger small mt-1">Selecciona una calificación.</div>
              }
            </div>

            <div class="mb-4">
              <label class="form-label small fw-semibold" style="color:#2d2d2d;">Comentario *</label>
              <textarea class="form-control rounded-3" rows="3"
                placeholder="¿Qué te pareció? Precio, sabor, atención..."
                [(ngModel)]="nuevoComentario" maxlength="300"
                style="border-color:#e8ddd0;"></textarea>
              <div class="text-end">
                <span class="text-muted small">{{ nuevoComentario.length }}/300</span>
              </div>
              @if (mostrarErrores && !nuevoComentario.trim()) {
                <div class="text-danger small">El comentario no puede estar vacío.</div>
              }
            </div>

            <button class="btn btn-vino w-100" (click)="enviarResena()">
              <i class="bi bi-send me-2"></i>Publicar reseña
            </button>

            @if (exito()) {
              <div class="alert mt-3 mb-0 text-center py-2 rounded-3"
                style="background:#e8f5e9; color:#2e7d32; border:none;">
                <i class="bi bi-check-circle me-1"></i>¡Reseña publicada exitosamente!
              </div>
            }
          </div>

        </div>
      </div>
    } @else {
      <div class="text-center py-5 text-muted">
        <i class="bi bi-exclamation-circle" style="font-size:3rem;"></i>
        <p class="mt-3">Restaurante no encontrado.</p>
        <a routerLink="/directorio" class="btn btn-outline-vino">Ver directorio</a>
      </div>
    }
  `
})
export class DetalleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  svc = inject(RestaurantesService);
  geo = inject(GeolocationService);

  restaurante = signal<Restaurante | null>(null);
  nuevoUsuario = '';
  nuevoComentario = '';
  nuevaCalificacion = 0;
  mostrarErrores = false;
  exito = signal(false);

  // Calcula distancia en tiempo real cuando cambia la ubicación o el restaurante
  distanciaInfo = computed(() => {
    const ubic = this.geo.ubicacion();
    const rest = this.restaurante();
    if (!ubic || !rest) return null;
    const metros = this.geo.calcularDistancia(ubic.lat, ubic.lng, rest.lat, rest.lng);
    return this.geo.obtenerInfo(metros);
  });

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const encontrado = this.svc.restaurantes().find(r => r.id === id) ?? null;
    this.restaurante.set(encontrado);
  }

  solicitarUbicacion() {
    this.geo.solicitarUbicacion();
  }

  enviarResena() {
    this.mostrarErrores = true;
    if (!this.nuevoUsuario.trim() || !this.nuevoComentario.trim() || this.nuevaCalificacion === 0) return;
    const id = this.restaurante()?.id;
    if (!id) return;
    this.svc.agregarResena(id, {
      usuario: this.nuevoUsuario.trim(),
      comentario: this.nuevoComentario.trim(),
      calificacion: this.nuevaCalificacion
    });
    const actualizado = this.svc.restaurantes().find(r => r.id === id) ?? null;
    this.restaurante.set(actualizado);
    this.nuevoUsuario = '';
    this.nuevoComentario = '';
    this.nuevaCalificacion = 0;
    this.mostrarErrores = false;
    this.exito.set(true);
    setTimeout(() => this.exito.set(false), 3000);
  }

  rango(n: number) { return Array.from({ length: n }, (_, i) => i); }
}
