import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { SERVICIOS_DISPONIBLES } from '../../constants/servicios-disponibles';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-crear-reserva',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './crear-reserva.component.html',
  styleUrl: './crear-reserva.component.css',
})
export class CrearReservaComponent {
  private readonly fb = inject(FormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly servicios = SERVICIOS_DISPONIBLES;

  readonly form = this.fb.nonNullable.group({
    nombreCliente: ['', [Validators.required, Validators.maxLength(100)]],
    fecha: ['', Validators.required],
    hora: ['', Validators.required],
    servicio: ['', Validators.required],
  });

  enviando = false;

  campoInvalido(campo: 'nombreCliente' | 'fecha' | 'hora' | 'servicio'): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  enviar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.enviando) {
      return;
    }

    const v = this.form.getRawValue();
    this.enviando = true;

    this.reservaService
      .crear({
        customerName: v.nombreCliente.trim(),
        date: v.fecha,
        time: this.normalizarHora(v.hora),
        service: v.servicio,
      })
      .subscribe({
        next: () => {
          this.enviando = false;
          void this.router.navigate(['/reservas']);
        },
        error: (err: unknown) => {
          this.enviando = false;
          this.toast.showError(this.extraerMensajeError(err));
        },
      });
  }

  private normalizarHora(hora: string): string {
    return hora.length === 5 ? `${hora}:00` : hora;
  }

  private extraerMensajeError(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      const body = err.error;
      if (typeof body === 'string' && body.trim().length > 0) {
        return body.length > 280 ? `${body.slice(0, 280)}…` : body;
      }
      if (body && typeof body === 'object') {
        const msg = (body as { message?: unknown }).message;
        if (typeof msg === 'string' && msg.trim().length > 0) {
          return msg;
        }
        const nested = (body as { error?: string }).error;
        if (typeof nested === 'string' && nested.trim().length > 0) {
          return nested;
        }
      }
      if (err.status === 0) {
        return 'No hay conexión con el servidor. Comprueba que el backend esté en ejecución.';
      }
    }
    return 'No se pudo guardar la reserva.';
  }
}
