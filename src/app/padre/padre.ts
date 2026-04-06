import { Component, signal } from '@angular/core';
import { HijoComponent } from '../hijo/hijo';

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class PadreComponent {
  contador = signal(0);

  historial = signal<string[]>([]);

  alIncremental() {
    this.contador.update((v) => v + 10);
    this.historial.update((h) => [
      `Hijo pidio +1->el contador es ${this.contador()}`,
      ...h,
    ]);
  }

  alDecremental() {
    this.contador.update((v) => v - 5);
    this.historial.update((h) => [
      `Hijo pidio -1 -> el contador es ${this.contador()}`,
      ...h,
    ]);
  }
}
