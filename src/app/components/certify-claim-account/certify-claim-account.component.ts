import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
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


@Component({
  selector: 'app-certify-claim-account',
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
  templateUrl: './certify-claim-account.component.html',
  styleUrl: './certify-claim-account.component.css',
  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ]
})
export class CertifyClaimAccountComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  stateForm: FormGroup;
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
  listMatDataSource = new MatTableDataSource<reconcile_claim_dto>([]);
  headers = new MatTableDataSource<header_claim_dto>([]);
  reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
  columnsToDisplay = ['select', 'id', 'dealer', 'account', 'wc', 'invoice', 'serie', 'iva', 'subtotal', 'total', 'estatus'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement: reconcile_claim_dto | null | undefined;

  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private reconcile_claims: reconcile_claims,
    private currentAccessService: CurrentAccessService,

    private exportService: ExportService,
    private certify_claim_account_service: certify_claim_account_service,
    private warrantyservice: WarrantyService,
    public utils: Utilerias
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

  userInformation: UserInformation | null = null;
  profileUser: string | null = null;
  filterValue: string = '';
  bandera: boolean = true;
  selectAllCheckbox = new FormControl(false); // Control del checkbox en el encabezado
  seleccion: boolean = false;

  loadReconcileData(): void {
    this.certify_claim_account_service.getCertifyClaims(
      this.selectedDistribuidor,
      this.selectedBranch,
      this.selectedYear,
      this.selectedWeek,
      this.selectedStatus,
      this.selectedWC).subscribe((data: reconciledto) => {
      this.headers = new MatTableDataSource<header_claim_dto>(data.header);
      this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(data.reconcileClaim);
    });
  }
  getClaimsByHeaderId(headerId: number): reconcile_claim_dto[] {
    return this.reconcile_claim.data.filter(claim => claim.id === headerId);
  }
  getClaimsForHeader(headerId: number): reconcile_claim_dto[] {
    return this.reconcile_claim.data.filter(claim => claim.id === headerId);
  }

  ngOnInit(): void {
    this.loadDealers();
    this.selectedDistribuidor = 0;
    this.selectedBranch = -1;
    this.loadYears();
    this.selectedWeek = 0;
    this.loadStatus();
    this.selectedStatus = 0;
    this.userInformation = this.currentAccessService.getUserInformation();
    this.profileUser = this.userInformation.roolName;
    this.loadWcs();
    this.selectedWC = 0;

  }

  ngAfterViewInit() {
    this.headers.paginator = this.paginator;
  }
  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
    });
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
    this.selectService.GetStatusCertifyAccount().subscribe((data) => {
      this.listStatus = data;
    });
  }
  validateToExport() {
    this.isExportEnabled = true;
    if (
      Number(this.selectedStatus) === 2 &&
      this.listMatDataSource.data.length > 0
    ) {
      this.isExportEnabled = false;
    }
  }
  onSelectChangeDealer(event: any) {
    this.loadBranch();
  }
  loadBranch() {
    this.selectService
      .getBranch(this.selectedDistribuidor)
      .subscribe((data) => {
        this.listBranch = data;
      });
  }
  exportToExcel(): void {
    this.exportService.exportToExcel(this.reconcile_claim, 'CuentaCertf');
  }
  btnFiltrar() {
    const selectedValue = this.stateForm.get('distribuidorSelect')?.value;
    this.filterValue = '';
    this.certify_claim_account_service.getCertifyClaims(
      this.selectedDistribuidor,
      this.selectedBranch,
      this.selectedYear,
      this.selectedWeek,
      this.selectedStatus,
      this.selectedWC
    ).subscribe((data: reconciledto) => {
      this.headers = new MatTableDataSource<header_claim_dto>(data.header);
      this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(data.reconcileClaim);
      this.headers.paginator = this.paginator;
    });
    this.isExportEnabled = false;
  }

  loadClaims() {
    this.certify_claim_account_service.getCertifyClaims(
      this.selectedDistribuidor,
      this.selectedBranch,
      this.selectedYear,
      this.selectedWeek,
      this.selectedStatus,
      this.selectedWC).subscribe((data: reconciledto) => {
      this.headers = new MatTableDataSource<header_claim_dto>(data.header);
      this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(data.reconcileClaim);
      this.headers.paginator = this.paginator;
    });
  }

  initialLoad() {
    this.selectedDistribuidor = 0;
    this.loadBranch();
    this.selectedBranch = -1;
    this.selectedWeek = 0;
    this.selectedStatus = 0;
    this.selectedWC = 0;

    this.listMatDataSource = new MatTableDataSource<reconcile_claim_dto>([]);
    this.listMatDataSource.paginator = this.paginator;
    this.headers.paginator = this.paginator;
    this.filterValue = '';
    this.headers = new MatTableDataSource<header_claim_dto>([]);
    this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
  }
  applyfilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.listMatDataSource.filter = filterValue.trim().toLowerCase();

    const filteredClaims: reconcile_claim_dto[] = this.listMatDataSource.filteredData;
  }

  getSummaryByWC(data: reconcile_claim_dto[]): resumeclaimdto[] {

    const summaryMap = new Map<string, resumeclaimdto>();
    data.forEach((claim) => {
      if (!summaryMap.has(claim.wc)) {
        summaryMap.set(claim.wc, new resumeclaimdto(claim.wc, 0, 0, 0));
      }

      const resumen = summaryMap.get(claim.wc)!;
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
  private checkboxes: NodeListOf<HTMLInputElement> | null = null;

  seleccionatodo(event: any) {
    this.seleccion = !this.seleccion;
    this.checkboxes = document.querySelectorAll('table .check-row');
    this.checkboxes?.forEach(checkbox => {
      checkbox.checked = this.seleccion;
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

  selectedIds: number[] = [];

  toggleSelection(id: number, checked: boolean): void {
    if (checked) {
      if (!this.selectedIds.includes(id)) {
        this.selectedIds.push(id);
      }
    } else {
      this.selectedIds = this.selectedIds.filter(selectedId => selectedId !== id);
    }
  }

  toggleAllSelection(checked: boolean): void {
    if (checked) {
      this.selectedIds = this.headers.data.map(h => h.id);
    } else {
      this.selectedIds = [];
    }
  }

  isAllSelected(): boolean {
    return this.selectedIds.length === this.headers.data.length && this.headers.data.length > 0;
  }

  isSomeSelected(): boolean {
    return this.selectedIds.length > 0 && this.selectedIds.length < this.headers.data.length;
  }


  procesarSeleccionados(): void {
    let observables = this.selectedIds.map((id) =>
      this.certify_claim_account_service.setApproveRec(id)
    );

    forkJoin(observables).subscribe((responses) => {
      let allSuccess = responses.every(response => response.success);

      if (allSuccess) {
        this.warrantyservice.createLayout().subscribe((response) => {
        });
        this.bandera = true;
        this.showSuccess();
        this.btnFiltrar();
      } else {
        this.bandera = false;
        this.showError();
      }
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

   onYearChange(yearId: number) {
    this.selectedYear = this.stateForm.get('yearSelect')?.getRawValue();
    this.loadWeeks();
  }
}
