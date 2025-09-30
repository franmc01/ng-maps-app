import { Component, viewChild, AfterViewInit, ElementRef, signal, effect } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../environments/environment';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-map',
  imports: [DecimalPipe],
  templateUrl: './map.html',
  styleUrl: './map.scss',
})
export class Map implements AfterViewInit {
  private readonly divElement = viewChild<ElementRef>('map');
  private readonly accessToken = environment.MAPBOX_KEY;
  private readonly map = signal<mapboxgl.Map | null>(null);
  protected readonly zoomLevel = signal<number>(1);
  protected readonly coordinates = signal<{ lng: number; lat: number }>({ lng: -75.591, lat: 6.244 });

  zoomEffect = effect(() => {
    if (!this.map()) return;

    this.map()?.setZoom(this.zoomLevel());
  });

  ngAfterViewInit() {
    const container = this.divElement()?.nativeElement;
    if (!container) throw new Error('Map container not found');

    mapboxgl.accessToken = this.accessToken;
    const map = new mapboxgl.Map({
      container,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: this.coordinates(),
      zoom: this.zoomLevel(),
    });

    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map) {
    map.on('zoomend', (event) => {
      const newZoom = event.target.getZoom();
      this.zoomLevel.set(newZoom);
    });

    map.on('moveend', () => {
      const center = map.getCenter();
      this.coordinates.set(center);
    });

    map.on('load', () => {
      console.log('Map loaded');
    });

    map.addControl(new mapboxgl.FullscreenControl());
    map.addControl(new mapboxgl.NavigationControl());
    map.addControl(new mapboxgl.ScaleControl());

    this.map.set(map);
  }

  handleZoomLevel(event: string) {
    const zoom = parseInt(event, 10);
    this.zoomLevel.set(zoom);
  }
}
