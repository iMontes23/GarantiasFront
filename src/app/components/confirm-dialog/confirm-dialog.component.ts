import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormControl,
  FormsModule, } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon'; // ✅ Agregado
import { SelectService } from '../../services/select.service';
import { WarrantyService } from '../../services/warranty.service';
import { CurrentAccessService } from '../../services/current-access.service';
import { optionselectdto } from '../../models/option-select-dto';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule, // ✅ Importado aquí
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
  ],
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css']
})
export class ConfirmDialogComponent implements OnInit {
  stateForm: FormGroup ;
  motivos: string[] = ['Monto no coincide', 'Otro'];
  motivoSeleccionado: string = '';
  comentario: string = '';

  listDistribuidores: optionselectdto[] = [];
  selectedMotivo: number | null = null;

  id: number;

  constructor(
      private fb: FormBuilder,
      private selectService: SelectService,
      private warrantyService: WarrantyService,
      private currentAccessService: CurrentAccessService,
      private dialogRef: MatDialogRef<ConfirmDialogComponent>,
      @Inject(MAT_DIALOG_DATA) public data:{ id: number}
    ) {
      this.stateForm = this.fb.group({
        motivoSelect: new FormControl(),
      });
      this.id = data.id;
    }
initialLoad() {
    this.selectedMotivo = 0;

  }
  ngOnInit(): void {
    this.selectedMotivo = 0;
    this.loadReasons();
  }
  loadReasons() {
    this.selectService.getReasons().subscribe((data) => {
      this.listDistribuidores = data;
    });
  }
  onConfirm():void{
    const result ={
      id: this.id,
      motivo:this.selectedMotivo,
      comentario:this.comentario
    }
    console.log('Datos enviados: ', result);
    this.dialogRef.close(result);
  }
  onCancel(): void {
    console.log('Cancelado');
  }
}