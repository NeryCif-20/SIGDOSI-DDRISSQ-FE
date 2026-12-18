import { Component, input, linkedSignal, model, output, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Point } from 'geojson';
import { Map } from '../map/map';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NumberInput } from '../number-input/number-input';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLocateFixed, lucideLocateOff } from '@ng-icons/lucide';

interface PointCoordinates {
  lat: number | null;
  lng: number | null;
}

@Component({
  imports: [Map, HlmFieldImports, HlmButtonImports, NumberInput, NgIcon],
  selector: 'sigdosi-map-point-picker',
  styles: ``,
  templateUrl: './map-point-picker.html',
  providers: [provideIcons({ lucideLocateFixed, lucideLocateOff })],
  host: {
    role: 'group',
    class: 'block',
  },
})
export class MapPointPicker implements FormValueControl<Point | null> {
  public readonly value = model<Point | null>(null);
  public readonly disabled = input(false);
  public readonly invalid = input(false);

  public readonly touch = output();

  private readonly map = viewChild.required(Map);

  protected readonly coordinates = linkedSignal<PointCoordinates>(() => {
    const point = this.value();
    return {
      lat: point?.coordinates[1] ?? null,
      lng: point?.coordinates[0] ?? null,
    };
  });

  protected onPointSelected(point: Point) {
    this.value.set(point);
    this.touch.emit();
  }

  protected updateCoordinate(key: 'lat' | 'lng', value: number | null) {
    const coordinates = { ...this.coordinates(), [key]: Number.isFinite(value) ? value : null };
    const { lat, lng } = coordinates;
    const valid = lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
    this.value.set(valid ? { type: 'Point', coordinates: [lng, lat] } : null);
    this.coordinates.set(coordinates);
  }

  protected centerOnPoint(): void {
    this.map().fitGeometry();
  }

  protected clear() {
    this.value.set(null);
    this.coordinates.set({
      lat: null,
      lng: null,
    });
    this.touch.emit();
  }

  protected onFocusOut(event: FocusEvent) {
    const container = event.currentTarget as HTMLElement;
    const next = event.relatedTarget as Node | null;
    if (!next || !container.contains(next)) {
      this.touch.emit();
    }
  }

  focus(options?: FocusOptions) {
    this.map().focus(options);
  }
}
