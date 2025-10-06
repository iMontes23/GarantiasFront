import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { optionselectdto } from '../../models/option-select-dto';
import { SelectService } from '../../services/select.service';
import { WarrantyService } from '../../services/warranty.service';
import { NotificationService } from '../../services/notification.service';
import { CurrentAccessService } from '../../services/current-access.service';
import { reconcile_claim_dto } from '../../models/reconcile_claim_dto';
import { reconciledto } from '../../models/reconciledto';
import { header_claim_dto } from '../../models/header_claim_dto';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { claiminvoicedto } from '../../models/claim-invoice-dto';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { reconcile_claims } from '../../services/reconcile_claims.service';
import { certify_claim_account_service } from '../../services/certify_claim_account_service';
import { UserInformation } from '../../utilerias/model/user-information';
import { resumeclaimdto } from '../../models/resume-clain-dto';
import Swal from 'sweetalert2';
import { forkJoin } from 'rxjs';
import { ExportService } from '../../services/Export.service';
import { Utilerias } from '../../utilerias/utileria';
import { notificationsdto } from '../../models/notifications-dto';
import { NotificationDialogComponent } from '../notification-dialog/notification-dialog.component';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-Notifications',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatTabsModule,
    MatCheckboxModule,
    FormsModule,
    MatButtonModule,
  ],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css',
  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ]
})
export class NotificationsComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  stateForm: FormGroup;

  listNotificacion: optionselectdto[] = [];
  selectedNotificacion: number | null = null;

  listPeriodicidad: optionselectdto[] = [];
  selectedPeriodicidad: number | null = null;

  listDistribuidores: optionselectdto[] = [];
  selectedDistribuidor: number | null = null;

  listBranch: optionselectdto[] = [];
  selectedBranch: number | null = null;
  listWeeks: optionselectdto[] = [];
  selectedWeek: number | null = null;
  listStatus: optionselectdto[] = [];
  selectedStatus: number | null = null;
  listWcs: optionselectdto[] = [];
  selectedWC: number | null = null;
  isExportEnabled: boolean = true;
  isCollapsed = true;
  seleccionados: number[] = [];
  seleccionadosInvoice: number[] = [];
  listMatDataSource = new MatTableDataSource<notificationsdto>([]);
  headers = new MatTableDataSource<header_claim_dto>([]);
  reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
  // columnsToDisplay = ['select', 'id', 'dealer', 'account', 'wc', 'invoice', 'serie', 'iva', 'subtotal', 'total', 'estatus'];
  // columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];

  displayedColumns: string[] = [
    'id',
    'idNotification',
    'Notificacion',
    'Periodicidad',
    'Usuario',
    'Destinatario',
    'Dealer',
    'Estatus',
    'acciones',
  ];
  displayedResumeColumns: string[] = ['wc', 'subtotal', 'iva', 'total'];

  expandedElement: reconcile_claim_dto | null | undefined;

  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private notificationService: NotificationService,
    private reconcile_claims: reconcile_claims,
    private currentAccessService: CurrentAccessService,

    private exportService: ExportService,
    private certify_claim_account_service: certify_claim_account_service,
    private warrantyservice: WarrantyService,
    public utils: Utilerias
  ) {
    this.stateForm = this.fb.group({
      notificacionSelect: new FormControl(),
      PeriodicidadSelect: new FormControl(),
      distribuidorSelect: new FormControl(),

      sucursalSelect: new FormControl(),
      yearSelect: new FormControl(),
      semanaSelect: new FormControl(),
      wcSelect: new FormControl(),
      estatusSelect: new FormControl(),
      filterInput: new FormControl(),
    });
  }

  userInformation: UserInformation | null = null;
  profileUser: string | null = null;
  filterValue: string = '';
  bandera: boolean = true;
  selectAllCheckbox = new FormControl(false); // Control del checkbox en el encabezado
  seleccion: boolean = false;

  readonly dialog = inject(MatDialog);

  loadReconcileData(): void {

  }


  ngOnInit(): void {
    this.loadNotifications();
    this.selectedNotificacion = 0;

    this.loadPeriodicity();
    this.selectedPeriodicidad = 0;

    this.loadDealers();
    this.selectedDistribuidor = 0;

    this.listMatDataSource = new MatTableDataSource<notificationsdto>([]);
    this.listMatDataSource.paginator = this.paginator;
  }

  ngAfterViewInit() {
    this.headers.paginator = this.paginator;
  }
  loadNotifications() {
    this.selectService.GetNotifications().subscribe((data) => {
      this.listNotificacion = data;
    });
  }

  btnFiltrar() {
    this.loadNotificationsSettings();
  }

  loadPeriodicity() {
    this.selectService.GetPeriodicity().subscribe((data) => {
      this.listPeriodicidad = data;
    });
  }

  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
    });
  }

  initialLoad() {
    this.selectedNotificacion = 0;
    this.listMatDataSource = new MatTableDataSource<notificationsdto>([]);
    this.listMatDataSource.paginator = this.paginator;
  }
  applyfilter(event: Event) {

  }

  loadNotificationsSettings() {
    this.notificationService
      .GetNotificationsSettings(
        this.selectedNotificacion,
        this.selectedPeriodicidad,
        this.selectedDistribuidor,
      )
      .subscribe((data) => {
        this.listMatDataSource = new MatTableDataSource<notificationsdto>(data);
        this.listMatDataSource.paginator = this.paginator;
        console.log(data);
      });
  }

  EDITADIALOG(EVENT: any) {
    this.notificationService.GetNotificacionesByID(EVENT).subscribe((data) => {
      if (data[0].id > 0){
        console.log('d2', data);
        this.openDialog2(data[0].notificacionID, data[0].cd_Dealer);
      }else{
        //console.log('d1');
        this.openDialog();
      }
    });
  }
  openDialog(): void {
    const dialogRef = this.dialog.open(NotificationDialogComponent, {
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.success) {
        //this.procesarCancelacion(result.id, result.motivo, result.comentario);
        this.showSuccess();
      }
    });
  }
  openDialog2(ID: any, ID2: any): void {
    const dialogRef = this.dialog.open(NotificationDialogComponent, {
      data: { id: ID, id2: ID2 },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result.success) {
        this.showSuccess();
      }
    });
  }
  btnActivar(element: any) {
    Swal.fire({
      title: '¿Estás seguro que deseas activar?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Aceptar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {

      }
    });
  }

  btnDeshacer(element: any) {

    Swal.fire({
      title: '¿Estás seguro que deseas deshacer la notificación?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Aceptar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        console.log('1');
        this.notificationService.UpdateNotificarion(element.cd_ID).subscribe((data) => {
      console.log('modifico NOTIFICACION', data);
      //this.listDistribuidores = data;
    });
        this.loadNotificationsSettings();
        this.showSuccess();
      }
    });
  }

  guardarSeleccion() {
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
}
