import {
  afterNextRender,
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { GeoJsonObject, Point } from 'geojson';
import {
  CircleMarkerOptions,
  MapOptions,
  TileLayerOptions,
  Map as LMap,
  GeoJSON,
  map as Lmap,
  tileLayer,
  geoJson,
  circleMarker,
  LeafletMouseEvent,
} from 'leaflet';

const MAP_DEFAULT_OPTIONS: MapOptions = {
  center: [14.8347, -91.518],
  zoom: 12,
  minZoom: 4,
  maxZoom: 20,
  zoomControl: true,
  attributionControl: true,
};

const MAP_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const MAP_TILE_OPTIONS: TileLayerOptions = {
  maxZoom: 20,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

const MAP_POINT_OPTIONS: CircleMarkerOptions = {
  radius: 9,
  color: '#ffffff',
  weight: 3,
  fillColor: '#2563eb',
  fillOpacity: 1,
};

@Component({
  selector: 'sigdosi-map',
  styles: ``,
  templateUrl: './map.html',
  host: {
    class: 'w-full block h-87.5 min-h-50',
  },
})
export class Map {
  public readonly geometry = input<GeoJsonObject | null>(null);
  public readonly options = input<MapOptions>({});
  public readonly selectable = input(false);
  public readonly autoFit = input(true);

  public readonly pointSelected = output<Point>();

  private readonly destroyRef = inject(DestroyRef);

  private readonly container = viewChild.required<ElementRef<HTMLDivElement>>('mapContainer');

  private geometryLayer?: GeoJSON;
  private resizeObserver?: ResizeObserver;

  private readonly map = signal<LMap | null>(null);

  constructor() {
    afterNextRender({
      mixedReadWrite: () => this.initializeMap(),
    });
    afterRenderEffect({
      mixedReadWrite: () => this.renderGeometry(),
    });
    this.destroyRef.onDestroy(() => {
      this.resizeObserver?.disconnect();
      this.map()?.remove();
    });
  }

  private initializeMap() {
    const element = this.container().nativeElement;
    const map = Lmap(element, {
      ...MAP_DEFAULT_OPTIONS,
      ...this.options(),
    });
    tileLayer(MAP_TILE_URL, MAP_TILE_OPTIONS).addTo(map);
    this.geometryLayer = geoJson(undefined, {
      pointToLayer: (_, latlng) => circleMarker(latlng, MAP_POINT_OPTIONS),
    }).addTo(map);
    map.on('click', (event: LeafletMouseEvent) => {
      if (!this.selectable()) {
        return;
      }
      const { lat, lng } = event.latlng.wrap();
      this.pointSelected.emit({ type: 'Point', coordinates: [lng, lat] });
    });
    this.resizeObserver = new ResizeObserver(() => map.invalidateSize());
    this.resizeObserver.observe(element);
    this.map.set(map);
  }

  private renderGeometry() {
    const map = this.map();
    const geometry = this.geometry();
    const autoFit = this.autoFit();
    if (!map || !this.geometryLayer) {
      return;
    }
    this.geometryLayer.clearLayers();
    if (!geometry) {
      return;
    }
    this.geometryLayer.addData(geometry);
    if (autoFit) {
      this.fitGeometry();
    }
  }

  public fitGeometry() {
    const bounds = this.geometryLayer?.getBounds();
    if (!bounds?.isValid()) {
      return;
    }
    this.map()?.fitBounds(bounds, {
      padding: [30, 30],
      maxZoom: 16,
    });
  }

  public focus(options?: FocusOptions) {
    this.container().nativeElement.focus(options);
  }
}
