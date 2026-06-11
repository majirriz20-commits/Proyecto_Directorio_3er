import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { DirectorioComponent } from './pages/directorio/directorio.component';
import { MapaComponent } from './pages/mapa/mapa.component';
import { ResenasComponent } from './pages/resenas/resenas.component';
import { DetalleComponent } from './pages/detalle/detalle.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'directorio', component: DirectorioComponent },
  { path: 'mapa', component: MapaComponent },
  { path: 'resenas', component: ResenasComponent },
  { path: 'restaurante/:id', component: DetalleComponent },
  { path: '**', redirectTo: '' }
];
