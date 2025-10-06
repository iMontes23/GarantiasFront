import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-conversion-reclamo-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './conversion-reclamo-modal.component.html',
  styleUrl: './conversion-reclamo-modal.component.css',
})
export class ConversionReclamoModalComponent {
  tipoCambio: number = 0;
  mostrarErrorTipoCambio = false;

  fuente: string = '';
  mostrarErrorFuente = false;

  constructor(
    public dialogRef: MatDialogRef<ConversionReclamoModalComponent>,
  ) { }

  ngOnInit() { }

  cancelar() {
    this.dialogRef.close();
  }

  confirmar(): void {
    console.log(this.fuente);
    console.log(this.tipoCambio);
    this.mostrarErrorTipoCambio = !this.tipoCambio || this.tipoCambio === 0;
    this.mostrarErrorFuente = this.fuente.trim() === '';

    if (this.mostrarErrorTipoCambio || this.mostrarErrorFuente) {
      return; // No continuar si hay errores
    }

    this.dialogRef.close({
      tipoCambio: this.tipoCambio,
      fuente: this.fuente,
    });
  }

  redondear(valor: string | number): number { 
    const num = parseFloat(valor as string); 
    return parseFloat(num.toFixed(6)); 
  }   
}
