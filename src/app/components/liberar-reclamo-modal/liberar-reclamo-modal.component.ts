import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { optionselectdto } from '../../models/option-select-dto';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { SelectService } from '../../services/select.service';


@Component({
  selector: 'app-liberar-reclamo-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule],
  templateUrl: './liberar-reclamo-modal.component.html',
  styleUrl: './liberar-reclamo-modal.component.css'
})
export class LiberarReclamoModalComponent {

  comentario: string = '';
  listMotivos: optionselectdto[] = [];
  selectedMotivo: number | null = null;

  

  mostrarErrorMotivo = false;
  mostrarErrorComentario = false;

  constructor(
    public dialogRef: MatDialogRef<LiberarReclamoModalComponent>,
    private selectService: SelectService
  ){}

  ngOnInit()
  {
    this.selectService.GetReasonApproval().subscribe(data =>{
      this.listMotivos = data;
      this.selectedMotivo = 0;
    });
  }

  cancelar(){
    this.dialogRef.close();
  }

  confirmar(): void { 
    this.mostrarErrorMotivo = !this.selectedMotivo || this.selectedMotivo === 0; 
    this.mostrarErrorComentario = !this.comentario || this.comentario.trim() === ''; 
    
    if (this.mostrarErrorComentario) { 
      return; // No continuar si hay errores 
    } 
  
    this.dialogRef.close({ 
      motivoId: this.selectedMotivo, 
      comentario: this.comentario 
    }); 

  } 

}
