import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl, { LngLat, LngLatLike } from 'mapbox-gl';
import { environment } from '../../../environments/environment';
import { JsonPipe } from '@angular/common';

interface Marker {
  id: string;
  color: string;
  mapboxMarker: mapboxgl.Marker;
}

@Component({
  selector: 'app-markers',
  imports: [JsonPipe],
  templateUrl: './markers.html',
  styleUrl: './markers.scss',
})
export class Markers implements AfterViewInit {
  protected readonly markers = signal<Marker[]>([]);
  protected readonly mapElement = viewChild<ElementRef>('map');
  private readonly map = signal<mapboxgl.Map | null>(null);

  ngAfterViewInit() {
    const mapContainer = this.mapElement()?.nativeElement;
    if (!mapContainer) throw new Error('Map container not found');

    const center = [-79.00476, -2.896843] as unknown as LngLat;

    mapboxgl.accessToken = environment.MAPBOX_KEY;
    const map = new mapboxgl.Map({
      container: mapContainer,
      style: 'mapbox://styles/mapbox/streets-v10',
      center,
      zoom: 13,
    });

    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map) {
    map.on('click', (event) => {
      // Get the longitude and latitude
      const lngLat = map.unproject(event.point);

      // Create a new color for the marker
      const color = '#xxxxxx'.replace(/x/g, (y) => ((Math.random() * 16) | 0).toString(16));

      // Create the marker
      const marker = new mapboxgl.Marker({ color }).setLngLat(lngLat).addTo(map);

      // Add the marker to the markers signal
      this.markers.update((markers) => [
        ...markers,
        { id: new Date().getTime().toString(), color, mapboxMarker: marker },
      ]);

      // Center the map on the new marker
      console.log(this.markers());
    });

    // Save the map instance
    this.map.set(map);
  }

  flyToMarker(lngLat: LngLatLike) {
    if (!this.map()) return;

    this.map()?.flyTo({ center: lngLat });
  }

  deleteMarker(marker: Marker) {
    this.markers.update((markers) => markers.filter((m) => m.id !== marker.id));
    marker.mapboxMarker.remove();
  }
}
