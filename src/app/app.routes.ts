import { Routes } from '@angular/router';
import { Properties } from './pages/properties/properties';
import { Markers } from './pages/markers/markers';
import { Map } from './pages/map/map';

export const routes: Routes = [
  {
    path: '',
    component: Map,
    title: 'Map'
  },
  {
    path: 'map',
    component: Map,
    title: 'Map'
  },
  {
    path: 'properties',
    component: Properties,
    title: 'Properties'
  },
  {
    path: 'markers',
    component: Markers,
    title: 'Markers'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
