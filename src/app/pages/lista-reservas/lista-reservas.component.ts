import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Reservation } from '../../model/reservation.model';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-lista-reservas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-reservas.component.html',
  styleUrl: './lista-reservas.component.css',
})
export class ListaReservasComponent implements OnInit {
  private readonly reservaService = inject(ReservaService);

  readonly reservas = signal<Reservation[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly cancelandoId = signal<number | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.reservaService.obtenerTodas().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las reservas.');
        this.cargando.set(false);
      },
    });
  }

  cancelar(id: number): void {
    this.cancelandoId.set(id);
    this.error.set(null);
    this.reservaService.cancelar(id).subscribe({
      next: () => {
        this.cancelandoId.set(null);
        this.cargar();
      },
      error: () => {
        this.cancelandoId.set(null);
        this.error.set('No se pudo cancelar la reserva.');
      },
    });
  }

  puedeCancelar(reserva: Reservation): boolean {
    return reserva.status !== 'CANCELED';
  }
}
