import { Component, OnInit, OnDestroy, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RestaurantesService } from '../../services/restaurantes.service';

// Colores y emojis por categoría de tipo de comida
const CATEGORIA_CONFIG: Record<string, { color: string; emoji: string }> = {
  'Café':                    { color: '#6f4e37', emoji: '☕' },
  'Café / Brunch':           { color: '#6f4e37', emoji: '☕' },
  'Panadería / Café':        { color: '#6f4e37', emoji: '☕' },
  'Tacos':                   { color: '#c0392b', emoji: '🌮' },
  'Quesadillas':             { color: '#e67e22', emoji: '🫓' },
  'Antojitos':               { color: '#e67e22', emoji: '🌽' },
  'Antojitos Mexicanos':     { color: '#e67e22', emoji: '🌽' },
  'Comida Mexicana':         { color: '#27ae60', emoji: '🍲' },
  'Pizza':                   { color: '#c0392b', emoji: '🍕' },
  'Hamburguesas / Tacos':    { color: '#e74c3c', emoji: '🍔' },
  'Árabe / Kebabs':          { color: '#8e44ad', emoji: '🥙' },
  'Mariscos':                { color: '#2980b9', emoji: '🦐' },
  'Argentina':               { color: '#2c3e50', emoji: '🥩' },
  'Carnes / Parrilla':       { color: '#7f8c8d', emoji: '🥩' },
  'Brunch / Parrilla':       { color: '#16a085', emoji: '🍳' },
  'Barbacoa':                { color: '#784212', emoji: '🌮' },
  'Pastelería / Bistró':     { color: '#d35400', emoji: '🧁' },
  'Francesa':                { color: '#1a5276', emoji: '🥐' },
};

function getConfig(tipo: string) {
  return CATEGORIA_CONFIG[tipo] ?? { color: '#6b2737', emoji: '🍽️' };
}

@Component({
  selector: 'app-mapa',
  template: `
    <div style="background:#f5f5f5; min-height:100vh;">

      <!-- Header -->
      <div class="py-4 text-white text-center"
        style="background:linear-gradient(135deg, #1a1a2e, #6b2737);">
        <i class="bi bi-map" style="font-size:2.5rem; color:#e8ddd0;"></i>
        <h1 class="display-5 fw-bold mt-2">Mapa Interactivo</h1>
        <p style="opacity:.75;" class="mb-0">
          Haz clic en un marcador para ver nombre, tipo, horario y precio
        </p>
      </div>

      <div class="container-fluid py-3">

        <!-- Mapa -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-3">
          <div id="mapa-leaflet" style="width:100%; height:520px;"></div>
        </div>

        <!-- Leyenda de categorías -->
        <div class="card border-0 shadow-sm rounded-4 p-3 mb-3">
          <p class="fw-semibold small mb-2" style="color:#1a1a2e;">
            <i class="bi bi-tags me-1"></i>Categorías en el mapa
          </p>
          <div class="d-flex flex-wrap gap-2">
            @for (cat of categorias; track cat.tipo) {
              <span class="badge rounded-pill px-3 py-2"
                [style.background]="cat.color"
                style="color:#fff; font-size:.78rem;">
                {{ cat.emoji }} {{ cat.tipo }}
              </span>
            }
          </div>
        </div>

      </div>
    </div>
  `
})
export class MapaComponent implements OnInit, OnDestroy {
  private svc = inject(RestaurantesService);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  private map: any = null;
  categorias: { tipo: string; color: string; emoji: string }[] = [];

  async ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    // Llenar categorías ANTES del await para que Angular las detecte
    const tiposUnicos = [...new Set(this.svc.restaurantes().map(r => r.tipo))];
    this.categorias = tiposUnicos.map(tipo => ({
      tipo,
      ...getConfig(tipo)
    }));
    this.cdr.detectChanges();

    // Importación dinámica (solo en browser, necesario para SSR)
    const L = await import('leaflet');

    // Inicializar el mapa centrado en La Salle Bajío Campestre
    this.map = L.map('mapa-leaflet').setView([21.1509, -101.7119], 15);

    // Capa de tiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(this.map);

    // Marcador especial para el campus
    const campusIcon = L.divIcon({
      html: `<div style="
        background:#1a1a2e;
        color:#e8ddd0;
        border-radius:50%;
        width:38px; height:38px;
        display:flex; align-items:center; justify-content:center;
        font-size:18px;
        border:3px solid #e8ddd0;
        box-shadow:0 2px 8px rgba(0,0,0,0.35);
      ">🏫</div>`,
      className: '',
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      popupAnchor: [0, -22]
    });

    L.marker([21.1509, -101.7119], { icon: campusIcon })
      .addTo(this.map)
      .bindPopup(`
        <div style="font-family:sans-serif; min-width:160px;">
          <strong style="color:#1a1a2e;">🏫 Universidad La Salle Bajío</strong><br>
          <span style="font-size:.85rem; color:#666;">Campus Campestre</span>
        </div>
      `);

    // Marcadores por restaurante con ícono por categoría
    for (const r of this.svc.restaurantes()) {
      const cfg = getConfig(r.tipo);

      const icon = L.divIcon({
        html: `<div style="
          background:${cfg.color};
          color:#fff;
          border-radius:50%;
          width:34px; height:34px;
          display:flex; align-items:center; justify-content:center;
          font-size:16px;
          border:2.5px solid #fff;
          box-shadow:0 2px 6px rgba(0,0,0,0.3);
          cursor:pointer;
        ">${cfg.emoji}</div>`,
        className: '',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -20]
      });

      const promedio = r.resenas.length > 0
        ? (r.resenas.reduce((s, re) => s + re.calificacion, 0) / r.resenas.length).toFixed(1)
        : 'Sin calificación';

      const estrellas = r.resenas.length > 0
        ? '★'.repeat(Math.round(Number(promedio))) + '☆'.repeat(5 - Math.round(Number(promedio)))
        : '';

      L.marker([r.lat, r.lng], { icon })
        .addTo(this.map)
        .bindPopup(`
          <div style="font-family:sans-serif; min-width:190px; max-width:220px;">
            <strong style="color:#1a1a2e; font-size:.95rem;">${r.nombre}</strong><br>
            <span style="
              display:inline-block;
              background:${cfg.color};
              color:#fff;
              border-radius:20px;
              padding:1px 8px;
              font-size:.75rem;
              margin:4px 0;
            ">${cfg.emoji} ${r.tipo}</span>
            <br>
            <span style="font-size:.82rem; color:#444;">
              💰 <strong>${r.precio}</strong> &nbsp;·&nbsp;
              🚶 ${r.distancia}
            </span><br>
            <span style="font-size:.82rem; color:#555;">
              🕐 ${r.horario}
            </span><br>
            ${r.resenas.length > 0 ? `
              <span style="font-size:.82rem; color:#e67e22;">
                ${estrellas} <strong>${promedio}</strong>
                <span style="color:#888;">(${r.resenas.length} reseña${r.resenas.length > 1 ? 's' : ''})</span>
              </span>
            ` : '<span style="font-size:.8rem; color:#aaa;">Sin reseñas aún</span>'}
          </div>
        `);
    }
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }
}
