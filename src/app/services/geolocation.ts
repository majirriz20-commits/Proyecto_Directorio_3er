import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface UbicacionUsuario {
  lat: number;
  lng: number;
}

export interface DistanciaInfo {
  metros: number;
  textoDistancia: string;
  textoTiempo: string;
}

@Injectable({ providedIn: 'root' })
export class GeolocationService {
  private platformId = inject(PLATFORM_ID);

  ubicacion = signal<UbicacionUsuario | null>(null);
  error = signal<string | null>(null);
  cargando = signal(false);

  // Fórmula de Haversine: calcula distancia en metros entre dos coordenadas
  calcularDistancia(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371000; // Radio de la Tierra en metros
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // Convierte metros a texto legible y calcula tiempo a pie (velocidad promedio: 5 km/h)
  obtenerInfo(metros: number): DistanciaInfo {
    const textoDistancia =
      metros < 1000
        ? `${Math.round(metros)} m`
        : `${(metros / 1000).toFixed(1)} km`;

    const minutos = Math.round((metros / 1000 / 5) * 60);
    const textoTiempo =
      minutos < 1
        ? 'Menos de 1 min a pie'
        : minutos === 1
        ? '1 min a pie'
        : `${minutos} min a pie`;

    return { metros, textoDistancia, textoTiempo };
  }

  // Solicita permiso y obtiene ubicación actual del usuario
  solicitarUbicacion(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (!navigator.geolocation) {
      this.error.set('Tu navegador no soporta geolocalización.');
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.ubicacion.set({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        this.cargando.set(false);
      },
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            this.error.set('Permiso de ubicación denegado.');
            break;
          case err.POSITION_UNAVAILABLE:
            this.error.set('Ubicación no disponible en este momento.');
            break;
          case err.TIMEOUT:
            this.error.set('Tiempo de espera agotado al obtener ubicación.');
            break;
          default:
            this.error.set('No se pudo obtener la ubicación.');
        }
        this.cargando.set(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }
}
