import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-hijo',
  templateUrl: './hijo.html',
  styleUrl: './hijo.css',
})
export class HijoComponent {
  valor = input.required<number>();
  incrementar = output<void>();
  decrementar = output<void>();

  sumar() {
    this.incrementar.emit();
  }

  restar() {
    this.decrementar.emit();
  }
}
