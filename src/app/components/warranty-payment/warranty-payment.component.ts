import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { SelectService } from '../../services/select.service';
import { ExportService } from '../../services/Export.service';
import { WarrantyService } from '../../services/warranty.service';
import { ClaimsService } from '../../services/claims.service';
import { optionselectdto } from '../../models/option-select-dto';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormControl, FormsModule } from '@angular/forms';
import { claimdto } from '../../models/claim-dto';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';
import { responseto } from '../../models/response-dto';
import { UserInformation } from '../../utilerias/model/user-information';
import { CurrentAccessService } from '../../services/current-access.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
// import { resumeclaimdto } from '../../models/resume-clain-dto';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { LiberarReclamoModalComponent } from '../liberar-reclamo-modal/liberar-reclamo-modal.component';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { resumeclaimdto } from '../../models/resume-clain-dto';
import { MatTooltipModule } from '@angular/material/tooltip';
import { claimTrafficLightdto } from '../../models/claim-Traffic-Light-dto';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SelectionModel } from '@angular/cdk/collections';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-warranty-payment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatTabsModule,
    FormsModule,
    MatButtonModule,
    MatTooltipModule,
    MatSort,
    MatSortModule,
    MatCheckboxModule,
  ],
  templateUrl: './warranty-payment.component.html',
  styleUrl: './warranty-payment.component.css',
  animations: [
    trigger('fadeInOut', [
      state('visible', style({ opacity: 1, transform: 'scale(1)' })),
      state('hidden', style({ opacity: 0, transform: 'scale(0.95)' })),
      transition('visible <=> hidden', [animate('200ms ease-in-out')]),
    ]),
  ],
})
export class WarrantyPaymentComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  stateForm: FormGroup;

  listDistribuidores: optionselectdto[] = [];
  selectedDistribuidor: number | null = null;

  listBranch: optionselectdto[] = [];
  selectedBranch: number | null = null;

  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;

  listWeeks: optionselectdto[] = [];
  selectedWeek: number | null = null;

  listStatus: optionselectdto[] = [];
  selectedStatus: number | null = null;

  listWcs: optionselectdto[] = [];
  selectedWC: number | null = null;

  listMotivos: optionselectdto[] = [];
  selectedMotivo: number | null = null;

  listTrafficLight: claimTrafficLightdto[] = [];

  listClaims: claimdto[] = [];

  displayedColumns: string[] = [
    'select',
    'id',
    'delaer',
    'branch',
    'country',
    'year',
    'weekYear',
    'claim',
    'vin',
    'wc',
    'description',
    'subtotal',
    'status',
    'reason',
    'descriptionReason',
    'acciones',
  ];
  displayedResumeColumns: string[] = ['wc', 'subtotal', 'iva', 'total', 'moneda'];

  selection = new SelectionModel<claimdto>(true, []);

  listMatDataSource = new MatTableDataSource<claimdto>([]);
  resumenDataSource = new MatTableDataSource<resumeclaimdto>([]);

  userInformation: UserInformation | null = null;
  profileUser: string | null = null;

  isExportEnabled: boolean = true;

  totalSubtotal: number = 0;
  totalIva: number = 0;
  totalTotal: number = 0;

  filterValue: string = '';

  isCollapsed = true;
  readonly dialog = inject(MatDialog);

  weekRangeTooltip: string = '';

  lastWcSelection: number[] = [];

  ngOnInit(): void {
    this.loadDealers();
    this.selectedDistribuidor = 0;
    this.selectedBranch = -1;
    this.loadYears();
    //this.loadWeeks();
    this.selectedWeek = 0;

    this.selectedStatus = 0;
    this.userInformation = this.currentAccessService.getUserInformation();
    this.profileUser = this.userInformation.roolName;

    if (this.profileUser === 'Administrador') {
      this.loadStatusAdmin();
    } else {
      this.loadStatus();
    }



    this.loadWcs();
    this.selectedWC = 0;
    this.selectedMotivo = 0;
    this.loadTrafficLight();
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  ngAfterViewInit() { }

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private warrantyService: WarrantyService,
    private exportService: ExportService,
    private currentAccessService: CurrentAccessService,
    private claimsService: ClaimsService
  ) {
    this.stateForm = this.fb.group({
      distribuidorSelect: new FormControl(),
      sucursalSelect: new FormControl(),
      yearSelect: new FormControl(),
      semanaSelect: new FormControl(),
      wcSelect: new FormControl(),
      estatusSelect: new FormControl(),
      filterInput: new FormControl(),
    });
  }

  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
    });
  }

  loadBranch() {
    this.selectService
      .getBranch(this.selectedDistribuidor)
      .subscribe((data) => {
        this.listBranch = data;
      });
  }

  loadYears() {
    this.selectService.getYears().subscribe((data) => {
      this.listYears = data;
      this.setValueYear();
      this.loadWeeks();
    });
  }

  setValueYear() {
    const currentYear = new Date().getFullYear();
    const found = this.listYears.find(
      (y) => y.value.toString() === currentYear.toString()
    );

    this.stateForm
      .get('yearSelect')
      ?.setValue(found ? currentYear.toString() : '0');
    this.selectedYear = currentYear;
  }

  loadWeeks() {
    this.selectService.getWeeksByYear(this.selectedYear).subscribe((data) => {
      this.listWeeks = data;
      this.selectedWeek = 0;
    });
  }

  loadWcs() {
    this.selectService.getWcs().subscribe((data) => {
      this.listWcs = data;
    });
  }

  loadStatus() {
    this.selectService.GetStatusWarranty().subscribe((data) => {
      this.listStatus = data;
    });
  }

  loadStatusAdmin() {
    this.selectService.GetStatusWarrantyAdmin().subscribe((data) => {
      this.listStatus = data;
    });
  }

  btnFiltrar() {
    const selectedValue = this.stateForm.get('distribuidorSelect')?.value;
    this.filterValue = '';
    this.loadClaims();
  }

  loadClaims() {
    this.claimsService
      .getClaimsToApprove(
        this.selectedDistribuidor,
        this.selectedBranch,
        this.selectedStatus,
        this.selectedYear,
        this.selectedWeek,
        this.getIdsWC()
      )
      .subscribe((data) => {
        this.listMatDataSource = new MatTableDataSource<claimdto>(data);
        this.listMatDataSource.paginator = this.paginator;
        this.listMatDataSource.sort = this.sort;
        this.disabledEnabledBtnExport();

        this.resumenDataSource = new MatTableDataSource<resumeclaimdto>(
          this.getSummaryByWC(data)
        );
      });
    this.selection.clear();
  }

  loadReasons() {
    this.selectService.getReasons().subscribe((data) => {
      this.listMotivos = data;
    });
  }

  loadTrafficLight() {
    this.warrantyService.getClaimTrafficLight().subscribe((data) => {
      this.listTrafficLight = data;
    });
  }

  getSummaryByWC(data: claimdto[]): resumeclaimdto[] {
    const summaryMap = new Map<string, resumeclaimdto>();
    data.forEach((claim) => {
      if (!summaryMap.has(claim.wc)) {
        summaryMap.set(claim.wc, new resumeclaimdto(claim.wc, 0, 0, 0));
      }

      const resumen = summaryMap.get(claim.wc)!;
      resumen.subtotal += claim.subtotal;
      resumen.iva += claim.iva;
      resumen.total += claim.total;
    });
    return Array.from(summaryMap.values()).map((summary) => ({
      ...summary,
      subtotal: parseFloat(summary.subtotal.toFixed(2)),
      iva: parseFloat(summary.iva.toFixed(2)),
      total: parseFloat(summary.total.toFixed(2)),
    }));
  }

  btnAprobar(element: any) {
    if(this.profileUser === 'Distribuidor')
    {
      Swal.fire({
        title: '¿Estás seguro que deseas aceptar?',
        text: 'Esta acción no se puede deshacer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Si, Aceptar',
        cancelButtonText: 'Cancelar',
      }).then((result) => {
        if (result.isConfirmed) {
          this.warrantyService
            .setApproveClaim(element.id, 2, 0, '')
            .subscribe((response) => {
              if (response.success) {
                this.showSuccess();
                this.loadClaims();
              } else {
                this.showError();
              }
            });
        }
      });
    }
    if(this.profileUser === 'Administrador')
    {
      const dialogReff = this.dialog.open(LiberarReclamoModalComponent, {
        width: '400px',
        data: { id: element.id },
      });

      dialogReff.afterClosed().subscribe(result=> {
        if(result)
        {
          this.warrantyService.setApproveClaimByAdmin(element.id, 2, result.motivoId, result.comentario).subscribe((response) => {
              if (response.success) {
                this.showSuccess();
                this.loadClaims();
              } else {
                this.showError();
              }
            });           
          
        }
      });
    }
  }

  btnRechazar(element: any) {
    Swal.fire({
      title: '¿Estás seguro que deseas rechazar?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Aceptar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.warrantyService
          .setApproveClaim(element.id, 3, 0, '')
          .subscribe((response) => {
            if (response.success) {
              this.showSuccess();
              this.loadClaims();
            } else {
              this.showError();
            }
          });
      }
    });
  }

  btnDeshacer(element: any) {
    Swal.fire({
      title: '¿Estás seguro que deseas deshacer?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Aceptar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.warrantyService
          .setApproveClaim(element.id, 1, 0, '')
          .subscribe((response) => {
            if (response.success) {
              this.showSuccess();
              this.loadClaims();
            } else {
              this.showError();
            }
          });
      }
    });
  }

  initialLoad() {
    this.selectedDistribuidor = 0;
    this.loadBranch();
    this.selectedBranch = -1;
    this.selectedWeek = 0;
    this.selectedStatus = 0;
    //this.selectedWC = 0;

    this.listMatDataSource = new MatTableDataSource<claimdto>([]);
    this.listMatDataSource.paginator = this.paginator;
    this.listMatDataSource.sort = this.sort;

    this.resumenDataSource = new MatTableDataSource<resumeclaimdto>([]);
    this.filterValue = '';
    this.selectedMotivo = 0;

    const control = this.stateForm.get('wcSelect');
    control?.setValue([0]);
    this.selection.clear();
  }

  onSelectChangeDealer(event: any) {
    this.loadBranch();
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

  applyfilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.listMatDataSource.filter = filterValue.trim().toLowerCase();

    const filteredClaims: claimdto[] = this.listMatDataSource.filteredData;

    this.resumenDataSource = new MatTableDataSource<resumeclaimdto>(
      this.getSummaryByWC(filteredClaims)
    );
  }

  exportToExcel(): void {
    const registrosFiltrados = this.listMatDataSource.data.filter(
      (x) => x.cd_Status === 2
    );

    const tempDataSource = new MatTableDataSource<claimdto>(registrosFiltrados);

    if (tempDataSource.data.length === 0 && this.profileUser != 'Administrador') {
      Swal.fire({
        icon: 'warning',
        title: 'Sin registros',
        text: 'No hay registros aprobados para exportar.',
      });
      return;
    }

    if (this.profileUser === 'Administrador') {
      this.exportService.exportToExcel(this.listMatDataSource, 'Pagos');
    } else {
      this.exportService.exportToExcel(tempDataSource, 'Pagos');
    }

  }

  nombrarExcel() {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}${(now.getMonth() + 1)
      .toString()
      .padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}`;
    const formattedTime = `${now.getHours().toString().padStart(2, '0')}${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}`;
    const fileName = `ReclamosAceptados_${formattedDate}_${formattedTime}.xlsx`;
    return fileName;
  }

  validateToExport() {
    this.isExportEnabled = true;
    if (this.profileUser === 'Administrador') {
      this.isExportEnabled = false;
    } else {
      if (
        Number(this.selectedStatus) === 2 &&
        this.listMatDataSource.data.length > 0
      ) {
        this.isExportEnabled = false;
        this.loadClaims();
      }
    }

  }

  disabledEnabledBtnExport() {
    this.isExportEnabled = true;
    if (this.profileUser === 'Administrador') {
      this.isExportEnabled = false;
    } else {
      if (
        Number(this.selectedStatus) === 2 &&
        this.listMatDataSource.data.length > 0
      ) {
        this.isExportEnabled = false;
      }
    }

  }

  getTotal(field: 'subtotal' | 'iva' | 'total'): number {
    const resultado = this.resumenDataSource.data.reduce(
      (acc, item) => acc + item[field],
      0
    );
    return parseFloat(resultado.toFixed(2));
  }
  openDialog(element: any): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { id: element.id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.procesarCancelacion(result.id, result.motivo, result.comentario);
      }
    });
  }

  procesarCancelacion(id: number, motivo: number | null, comentario: string) {
    this.warrantyService
      .setApproveClaim(id, 3, motivo, comentario)
      .subscribe((response) => {
        if (response.success) {
          this.showSuccess();
          this.loadClaims();
        } else {
          this.showError();
        }
      });
  }

  mostrarSemaforo(): void {
    let htmlContent = ` 
        <div style="max-height: 400px; overflow-y: auto;"> 
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;"> 
            <thead> 
              <tr style="background-color: #f2f2f2;"> 
                <th style="padding: 6px; border: 1px solid #ddd;">Color</th> 
                <th style="padding: 6px; border: 1px solid #ddd;">Estado</th> 
                <th style="padding: 6px; border: 1px solid #ddd;">Rango de días</th> 
                <th style="padding: 6px; border: 1px solid #ddd;">Descripción</th> 
              </tr> 
            </thead> 
            <tbody> `;
    this.listTrafficLight.forEach((item) => {
      htmlContent += `<tr> 
      <td style="text-align:center;"> 
        <span style="background-color: ${item.color}; width: 16px; height: 16px; display: inline-block; border-radius: 50%;"></span> 
      </td> 
      <td style="text-align: left;">${item.legend}</td> 
      <td>${item.startDay} - ${item.endDay}</td> 
      <td style="text-align: left;">${item.description}</td> 
    </tr>`;
    });

    htmlContent += ` 
      </tbody> 
    </table> 
  </div>`;

    Swal.fire({
      title: 'Semáforo de Reclamos',
      html: htmlContent,
      confirmButtonText: 'Cerrar',
      customClass: {
        confirmButton: 'btn btn-danger',
        title: 'titlejk',
      },
      buttonsStyling: false,
      width: '1000px',
    });
  }
  buscarSemana() { }

  onWeekChange(weekId: number) {
    if (this.selectedWeek === 0) {
      this.weekRangeTooltip = 'Selecciona una semana para filtrar los datos';
    } else {
      this.warrantyService
        .getWeekDaysRange(this.selectedWeek)
        .subscribe((response) => {
          this.weekRangeTooltip = response.message;
        });
    }
  }

  onYearChange(yearId: number) {
    this.selectedYear = this.stateForm.get('yearSelect')?.getRawValue();
    this.loadWeeks();
  }

  onWcSelectionChange(event: MatSelectChange): void {
    const current: number[] = event.value;
    const control = this.stateForm.get('wcSelect');

    if (!control) return;

    const previous = this.lastWcSelection;
    const added = current.find((val) => !previous.includes(val));
    const removed = previous.find((val) => !current.includes(val));

    if (added === 0) {
      control.setValue([0]);
    } else if (current.includes(0) && added !== undefined) {
      const cleaned = current.filter((val) => val !== 0);
      control.setValue(cleaned);
    }

    this.lastWcSelection = control.value || [];
  }

  getIdsWC(): string {
    const selected = this.stateForm.value.wcSelect;

    if (!Array.isArray(selected) || selected.length === 0) {
      return '';
    }

    if (selected.includes(0)) {
      return '';
    }

    return selected.join(',');
  }

  masterToggle() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.listMatDataSource.data.forEach((row) => {
        if (this.esSeleccionable(row)) {
          this.selection.select(row);
        }
      });
    }
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.listMatDataSource.data.filter((row) =>
      this.esSeleccionable(row)
    ).length;
    return numSelected === numRows;
  }

  obtenerSeleccionados() {

  }

  procesarSeleccionados() {
    if(this.profileUser === 'Distribuidor')
    {
      this.apruebaDistribuidor();
    }

    if(this.profileUser === 'Administrador')
    {
      this.apruebaAdministrador();
    }
  }

  apruebaDistribuidor()
  {
    const seleccionados = this.selection.selected;
    if (seleccionados.length === 0) {
      Swal.fire({ icon: 'warning', title: 'Sin selección', text: 'Por favor seleccionar al menos un elemento para aprobar' });
    }
    else {
      Swal.fire({
        title:
          '¿Seguro que deseas aprobar los reclamos ' + seleccionados.length.toString() + ' seleccionados?',
        text: 'Esta acción no se puede deshacer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, Aceptar',
        cancelButtonText: 'Cancelar',
      }).then((result) => {
        if (result.isConfirmed) {
          const requests = seleccionados.map((element) =>
            this.warrantyService.setApproveClaim(element.id, 2, 0, '')
          );

          forkJoin(requests).subscribe((responses) => {
            const exitosos = responses.filter((r) => r.success).length;
            const fallidos = responses.length - exitosos;

            let mensaje = `${exitosos} reclamo(s) aprobados correctamente.`;

            if (fallidos > 0) {
              mensaje += ` ${fallidos} fallaron.`;
            }

            Swal.fire({
              icon: exitosos > 0 ? 'success' : 'error',
              title: 'Resultado del procesamiento',
              text: mensaje,
            });

            this.loadClaims();
          });
        }
      });
    }
  }

  apruebaAdministrador(){
    const seleccionados = this.selection.selected;

    if (seleccionados.length === 0) {
      Swal.fire({ icon: 'warning', title: 'Sin selección', text: 'Por favor seleccionar al menos un elemento para aprobar' });
    }
    else{
      const dialogReff = this.dialog.open(LiberarReclamoModalComponent, {
        width: '400px',
        data: { id: 0},
      });

      dialogReff.afterClosed().subscribe(result=> {
        if(result)
        {
          const requests = seleccionados.map((element) =>
            this.warrantyService.setApproveClaimByAdmin(element.id, 2, result.motivoId, result.comentario)
          );

          forkJoin(requests).subscribe((responses) => {
            const exitosos = responses.filter((r) => r.success).length;
            const fallidos = responses.length - exitosos;

            let mensaje = `${exitosos} reclamo(s) aprobados correctamente.`;

            if (fallidos > 0) {
              mensaje += ` ${fallidos} fallaron.`;
            }

            Swal.fire({
              icon: exitosos > 0 ? 'success' : 'error',
              title: 'Resultado del procesamiento',
              text: mensaje,
            });

            this.loadClaims();
          });
        }
      });
          
    }
  }

  esSeleccionable(row: any): boolean {
    let response: boolean = false;
    if (this.profileUser === 'Distribuidor') {
      response = row.cd_Status === 1 && row.esProcesable > 0;
    }
    if(this.profileUser === 'Administrador')
    {
      response = row.cd_Status === 1 && row.esProcesable === 0;
    }
    return response;
  }

  toggleSelection(row: any): void {
    if (this.esSeleccionable(row)) {
      this.selection.toggle(row);
    }
  }
}
