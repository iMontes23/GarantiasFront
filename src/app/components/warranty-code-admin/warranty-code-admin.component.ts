import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormControl,
  FormsModule,
  Validators,
} from '@angular/forms';
import { warrantycodedto } from '../../models/warranty-code-dto';
import { WarrantyService } from '../../services/warranty.service';
import { CurrentAccessService } from '../../services/current-access.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-warranty-code-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatIconModule],
  templateUrl: './warranty-code-admin.component.html',
  styleUrl: './warranty-code-admin.component.css',
})
export class WarrantyCodeAdminComponent implements OnInit {
  stateForm: FormGroup;
  displayedColumns: string[] = [
    'cd_Warranty_Code',
    'nb_Warranty_Code',
    'nb_Account',
    'actions',
  ];
  dataSource = new MatTableDataSource<warrantycodedto>([]);
  editingControl = new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]{1,10}$/) ]);
  editingIndex: number | null = null;
  editingControls: FormControl[] = []; 

  constructor(
    private fb: FormBuilder,
    private warrantyService: WarrantyService,
    private currentAccessService: CurrentAccessService
  ) {
    this.stateForm = this.fb.group({
    });
  }
  ngOnInit(): void {
    this.loadWarrantyCodes();
  }

  loadWarrantyCodes() {
    this.warrantyService.getWarrantyCode().subscribe((data) => {
      this.dataSource = new MatTableDataSource<warrantycodedto>(data);
    });
  }

  startEditing(index: number, account: string) { 
    this.editingIndex = index; 
    if (!this.editingControls[index]) { 
      this.editingControls[index] = new FormControl(account, [ 
        Validators.required, 
        // Validators.pattern(/^\d{1,10}$/), 
        // Validators.pattern(/^[a-zA-Z0-9]*$/)
        Validators.pattern(/^[a-zA-Z0-9]{1,10}$/) 
      ]); 
    } 
  } 
  saveEdit(element: warrantycodedto, index: number) { 

    if (this.editingControls[index].valid) { 
      element.nb_Account = this.editingControls[index].value;
      this.warrantyService
        .updateWarrantyCode(element.cd_Warranty_Code, element.nb_Account)
        .subscribe((response) => {
          if (response.success) {
            this.showSuccess();
            this.loadWarrantyCodes();
            this.editingIndex = null;
          } else {
            this.showError();
          }
        });
    } 
  } 

  cancelEdit(index: number) {
    this.editingIndex = null; 
    delete this.editingControls[index]; // Eliminar el control asociado a la fila editada 
  } 

  saveEditOld(element: warrantycodedto) {
    
  }

  showSuccess(): void {
    Swal.fire({
      icon: 'success',
      title: '¡Éxito!',
      text: 'La operación se realizo correctamente',
      confirmButtonText: 'Aceptar',
    });
  }

  showError(): void {
    Swal.fire({
      icon: 'error',
      title: '¡Error!',
      text: 'Ocurrio un error al procesar la solicitud',
      confirmButtonText: 'Aceptar',
    });
  }

  trackByIndex(index: number, item: any): any { 
    return index; 
  } 
}
