import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormControl,
  FormsModule,
} from '@angular/forms';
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
import { NotificationService } from '../../services/notification.service';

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
    CommonModule,
  ],
  templateUrl: './notification-dialog.component.html',
  styleUrls: ['./notification-dialog.component.css']
})
export class NotificationDialogComponent implements OnInit {
  stateForm: FormGroup;
  //motivos: string[] = ['Monto no coincide', 'Otro'];
  motivoSeleccionado: string = '';
  comentario: string = '';

  //listDistribuidores: optionselectdto[] = [];
  selectedMotivo: number | null = null;

  listNotificacion: optionselectdto[] = [];
  selectedNotificacion: number | null = null;

  listDistribuidores: optionselectdto[] = [];
  selectedDistribuidor: number | null = null;

  listDestinatario: optionselectdto[] = [];
  selectedDestinatario: number | null = null;

  id: number;
  id2: number;

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private warrantyService: WarrantyService,
    private currentAccessService: CurrentAccessService,
    private dialogRef: MatDialogRef<NotificationDialogComponent>,
    private notificationService: NotificationService,
    @Inject(MAT_DIALOG_DATA) public data: { id: number, id2: number }
  ) {
    this.stateForm = this.fb.group({
      motivoSelect: new FormControl(),
      notificacionSelect: new FormControl(),
      distribuidorSelect: new FormControl(),
    });
    this.id = data.id;
    this.id2 = data.id2;
  }
  initialLoad() {
    this.selectedMotivo = 0;

    // if (this.id > 0) {
    //   this.selectedNotificacion = this.id;
    //   console.log('diagin', this.id);
    // }
    // if (this.id2 > 0) {
    //   this.selectedDistribuidor = this.id2;
    // }
  }
  ngOnInit(): void {

    this.loadNotifications();
    this.selectedNotificacion = 0;


    this.loadDealers();
    this.selectedDistribuidor = 0;

    // if (this.id > 0) {
    //   this.selectedNotificacion = this.id;
    //   //console.log('diagin', this.id);
    //   this.selectService.GetNotifications().subscribe((data) => {
    //   this.listNotificacion = data;
    //   this.selectedNotificacion = this.id;
    // });
    // }
    // if (this.id2 > 0) {
    //   console.log('diagin', this.id2);
    //   this.selectedDistribuidor = this.id2;
    // }
  }

  loadNotifications() {
    this.selectService.GetNotifications().subscribe((data) => {
      this.listNotificacion = data.map(item => new optionselectdto(item.value, item.text));
      const existe = this.listNotificacion.find(x => x.value === Number(this.id));
      console.log('¿ID esta en la lista?', existe);
      setTimeout(() => {
        //this.selectedNotificacion = this.id;
        this.loadEditNotifications();
      });
      
    });
    //this.loadEditNotifications();
  }

  loadEditNotifications() {
    //if (this.id > 0) {
      this.selectedNotificacion = Number(this.id);
      //console.log('diagin1111', this.id);
      console.log('seleccionado: ', this.selectedNotificacion);
    //}
  }

  onSelectChangeNotification(elemento: any) {
    console.log(elemento);
    this.selectService.getMail(elemento).subscribe((data) => {
      this.listDestinatario = data;
    });
  }

  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
      setTimeout(() => {
        this.loadEditDealers();
      });
    });
    //this.loadEditDealers();
  }

  loadEditDealers() {

    if (this.id2 > 0) {
      this.selectedDistribuidor = this.id2;
      //console.log('diagin2', this.id2);
    }

  }

  insertNotification() {
    // console.log(this.selectedNotificacion);
    // console.log(this.selectedDistribuidor);
    // console.log(this.selectedDestinatario);

    this.notificationService.InsertNotificationsSettings(this.selectedNotificacion, this.selectedDistribuidor, this.selectedDestinatario).subscribe((data) => {
      console.log('INSERTO NOTIFICACION', data);
      //this.listDistribuidores = data;
    });
  }

  validainsert() {
    if (this.id > 0) {
      this.editaNotificacion();
    } else {
      this.insertNotification();
    }
  }

  editaNotificacion() {
    this.notificationService.ActualizaNotificaciones(this.selectedNotificacion, this.selectedDistribuidor, this.selectedDestinatario).subscribe((data) => {
      console.log('Actualizo NOTIFICACION', data);
      //this.listDistribuidores = data;
    });
  }

  onConfirm(): void {
    const result = {
      //id: this.id,
      motivo: this.selectedMotivo,
      comentario: this.comentario,
      success: true
    }
    console.log('Datos enviados: ', result);
    //this.insertNotification();
    this.validainsert();
    this.dialogRef.close(result);
  }
  onCancel(): void {
    console.log('Cancelado');
    const result = {
      success: false
    }
    this.dialogRef.close(result);
  }
}