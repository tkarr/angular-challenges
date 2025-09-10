import { Injectable, signal } from '@angular/core';
import { City } from '../model/city.model';
import { CardStore } from './card.store';

@Injectable({
  providedIn: 'root',
})
export class CityStore implements CardStore {
  private cities = signal<City[]>([]);

  addAll(cities: City[]) {
    this.cities.set(cities);
  }

  addOne(city: City) {
    this.cities.set([...this.cities(), city]);
  }

  deleteOne(id: number) {
    this.cities.set(this.cities().filter((s) => s.id !== id));
  }
}
