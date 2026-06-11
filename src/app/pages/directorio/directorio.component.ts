import { Component, computed, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RestaurantesService } from '../../services/restaurantes.service';

@Component({
  selector: 'app-directorio',
  imports: [RouterLink],
  styles: [`
    .card-hover { transition:.2s; cursor:pointer; }
    .card-hover:hover { transform:translateY(-4px); box-shadow:0 8px 24px rgba(107,39,55,.15) !important; }
    .btn-vino { background:#6b2737; color:#e8ddd0; border:none; border-radius:10px; }
    .btn-vino:hover { background:#4e1d28; color:#e8ddd0; }
    .badge-precio-1 { background:#2d6a4f; color:#d8f3dc; }
    .badge-precio-2 { background:#6b2737; color:#e8ddd0; }
    .badge-precio-3 { background:#1a1a2e; color:#e8ddd0; }
  `],
  template: `
    <div style="background:#f5f5f5; min-height:100vh;">
      <div class="py-5 text-white text-center"
        style="background:linear-gradient(135deg, #1a1a2e, #6b2737);">
        <i class="bi bi-grid" style="font-size:2.5rem; color:#e8ddd0;"></i>
        <h1 class="display-5 fw-bold mt-2">Directorio Gastronómico</h1>
        <p style="opacity:.75;" class="mb-0">
          {{ filtrados().length }} lugares cerca de La Salle Bajío Campus Campestre
        </p>
      </div>

      <div class="container py-4">
        <div class="card border-0 shadow-sm rounded-4 mb-4 p-3">
          <div class="d-flex flex-wrap align-items-center gap-3">
            <span class="fw-semibold text-muted small">
              <i class="bi bi-funnel me-1"></i>Filtrar por precio:
            </span>
            <div class="d-flex flex-wrap gap-2">
              @for (p of precios; track p.valor) {
                <button
                  class="btn btn-sm px-3 fw-semibold"
                  [style.background]="filtroPrecio() === p.valor ? '#6b2737' : 'transparent'"
                  [style.color]="filtroPrecio() === p.valor ? '#e8ddd0' : '#6b2737'"
                  [style.border]="'1.5px solid #6b2737'"
                  (click)="setFiltro(p.valor)"
                  style="border-radius:20px;">
                  {{ p.etiqueta }}
                </button>
              }
            </div>
            <div class="ms-auto">
              <span class="text-muted small"><i class="bi bi-tag me-1"></i>Tipo:</span>
              <select class="form-select form-select-sm d-inline-block ms-2 w-auto"
                (change)="setTipo($event)"
                style="border-color:#e8ddd0; border-radius:8px;">
                <option value="">Todos</option>
                @for (t of tipos(); track t) {
                  <option [value]="t">{{ t }}</option>
                }
              </select>
            </div>
          </div>
        </div>

        <div class="row g-4">
          @for (r of filtrados(); track r.id) {
            <div class="col-12 col-md-6 col-lg-4">
              <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden card-hover">
                <div style="position:relative; height:180px; overflow:hidden; cursor:pointer;"
                  [routerLink]="['/restaurante', r.id]">
                  <img [src]="r.imagen" [alt]="r.nombre"
                    style="width:100%; height:100%; object-fit:cover;">
                  <span class="badge position-absolute top-0 end-0 m-2 fs-6 fw-bold"
                    [class.badge-precio-1]="r.precio === '$'"
                    [class.badge-precio-2]="r.precio === '$$'"
                    [class.badge-precio-3]="r.precio === '$$$'">
                    {{ r.precio }}
                  </span>
                  <span class="badge position-absolute top-0 start-0 m-2"
                    style="background:rgba(26,26,46,.75);">
                    {{ r.tipo }}
                  </span>
                </div>
                <div class="card-body p-3">
                  <h5 class="fw-bold mb-1" style="color:#1a1a2e;">{{ r.nombre }}</h5>
                  <p class="text-muted small mb-2">{{ r.descripcion }}</p>
                  <div class="d-flex gap-3 small text-muted mb-3">
                    <span><i class="bi bi-person-walking me-1"></i>{{ r.distancia }}</span>
                    <span><i class="bi bi-clock me-1"></i>{{ r.horario }}</span>
                  </div>

                  <div class="border-top pt-2">
  <div class="d-flex align-items-center justify-content-between mb-1">
    <p class="small fw-semibold mb-0" style="color:#6b2737;">
      <i class="bi bi-chat-left-text me-1"></i>
      Comentarios ({{ r.resenas.length }})
    </p>
    @if (r.resenas.length > 0) {
      <span class="small fw-bold" style="color:#e67e22;">
        ★ {{ svc.calcularPromedio(r.resenas).toFixed(1) }}
      </span>
    } @else {
      <span class="small text-muted">Sin calificación</span>
    }
  </div>
  @if (r.resenas.length > 0) {
    <div class="p-2 rounded-3 small" style="background:#faf8f6; border:1px solid #e8ddd0;">
      <span class="fw-semibold">{{ r.resenas[0].usuario }}:</span>
      "{{ r.resenas[0].comentario }}"
    </div>
  }
</div>

                </div>
                <div class="card-footer bg-transparent border-0 p-3 pt-0">
                  <a [routerLink]="['/restaurante', r.id]" class="btn btn-sm w-100 fw-semibold btn-vino">
                    <i class="bi bi-arrow-right me-1"></i>Ver detalle
                  </a>
                </div>
              </div>
            </div>
          }
          @empty {
            <div class="col-12 text-center py-5 text-muted">
              <i class="bi bi-search" style="font-size:3rem; color:#6b2737;"></i>
              <p class="mt-3">No hay lugares con ese filtro.</p>
              <button class="btn fw-semibold"
                style="border:1.5px solid #6b2737; color:#6b2737; border-radius:10px;"
                (click)="setFiltro('')">Ver todos</button>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class DirectorioComponent {
  svc = inject(RestaurantesService);
  filtroPrecio = signal('');
  filtroTipo = signal('');
  precios = [
    { valor: '', etiqueta: 'Todos' },
    { valor: '$', etiqueta: '$ Económico' },
    { valor: '$$', etiqueta: '$$ Moderado' },
    { valor: '$$$', etiqueta: '$$$ Premium' }
  ];
  tipos = computed(() => {
    const set = new Set(this.svc.restaurantes().map(r => r.tipo));
    return Array.from(set);
  });
  filtrados = computed(() => {
    return this.svc.restaurantes().filter(r => {
      const matchPrecio = !this.filtroPrecio() || r.precio === this.filtroPrecio();
      const matchTipo = !this.filtroTipo() || r.tipo === this.filtroTipo();
      return matchPrecio && matchTipo;
    });
  });
  setFiltro(valor: string) { this.filtroPrecio.set(valor); }
  setTipo(event: Event) { this.filtroTipo.set((event.target as HTMLSelectElement).value); }
}
