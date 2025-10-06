import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SelectService } from '../../services/select.service';
import { reconcile_claims } from '../../services/reconcile_claims.service';
import { CurrentAccessService } from '../../services/current-access.service';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { optionselectdto } from '../../models/option-select-dto';
import { UserInformation } from '../../utilerias/model/user-information';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormControl,
  FormsModule,
} from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import Swal from 'sweetalert2';
import { resumeclaimdto } from '../../models/resume-clain-dto';
import { reconcile_claim_dto } from '../../models/reconcile_claim_dto';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { forkJoin } from 'rxjs';
import { reconciledto } from '../../models/reconciledto';
import { header_claim_dto } from '../../models/header_claim_dto';
import { animate, state,  style,  transition,  trigger, } from '@angular/animations';
import { MatButtonModule } from '@angular/material/button';
import { ExportService } from '../../services/Export.service';
import { Noreconciledto } from '../../models/Noreconciledto';
import { FacturasNoCon } from '../../models/FacturasNoCon';
import { ReclamosnoCon } from '../../models/ReclamosnoCon';
import { DateAdapter } from '@angular/material/core';
import { Utilerias } from '../../utilerias/utileria';

@Component({
  selector: 'app-reconcile-claims',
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
    MatCheckboxModule,
    MatTooltipModule,
    FormsModule,
    MatButtonModule,
  ],
  templateUrl: './reconcile-claims.component.html',
  styleUrl: './reconcile-claims.component.css',
  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition(
        'expanded <=> collapsed',
        animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')
      ),
    ]),
  ],
})
export class ReconcileClaimsComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('paginatorFac') paginatorFac!: MatPaginator;
  @ViewChild('paginatorRec') paginatorRec!: MatPaginator;
  stateForm: FormGroup;
  listDistribuidores: optionselectdto[] = [];
  listDistribuidoresUnreconciledClaims: optionselectdto[] = [];
  selectedDistribuidor: number | null = null;
  selectedDistribuidorManualSelection: number | null = null;
  selectedDistribuidorManual: number | null = null;
  listBranch: optionselectdto[] = [];
  selectedBranch: number | null = null;
  listWeeks: optionselectdto[] = [];
  listWeeksManual: optionselectdto[] = [];
  selectedWeek: number | null = null;
  selectedWeekManual: number | null = null;
  listStatus: optionselectdto[] = [];
  selectedStatus: number | null = null;
  listWcs: optionselectdto[] = [];
  selectedWC: number | null = null;
  selectedWCManual: number | null = null;
  isExportEnabled: boolean = true;
  isCollapsed = true;
  seleccionados: number[] = [];
  seleccionadosInvoice: number[] = [];
  headers = new MatTableDataSource<header_claim_dto>([]);
  reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
  FacturasNoCon = new MatTableDataSource<FacturasNoCon>([]);
  ReclamosnoCon = new MatTableDataSource<ReclamosnoCon>([]);
  todosLosReclamos = new MatTableDataSource<ReclamosnoCon>([]);

  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;
  listYearsManual: optionselectdto[] = [];
  selectedYearManual: number | null = null;

  columnsToDisplay = [
    'select',
    'id',
    'dealer',
    'account',
    'wc',
    'invoice',
    'serie',
    'iva',
    'subtotal',
    'total',
    'estatus',
  ];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement: reconcile_claim_dto | null | undefined;
  facColumnsToDisplay = [
    'select',
    'id',
    'dealer',
    'serie',
    'folio',
    'subtotal',
    'year',
    'fechaCreacion',
    'estatus',
  ];
  noConColumnsToDisplay = [
    'select',
    'id',
    'dealer',
    'branch',
    'week',
    'claims',
    'vin',
    'wc',
    'descripcion',
    'subtotal',
    'estatus',
  ];

  subtotalInvoice: number = 0;
  subtotalClaims: number = 0;
  disableForReconciliation: boolean = true;

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private reconcile_claims: reconcile_claims,
    private exportService: ExportService,
    private currentAccessService: CurrentAccessService,
    public utils: Utilerias
  ) {
    this.stateForm = this.fb.group({
      distribuidorSelect: new FormControl(),
      distribuidorSelectManual: new FormControl(),
      sucursalSelect: new FormControl(),
      yearSelect: new FormControl(),
      yearSelectManual: new FormControl(),
      semanaSelect: new FormControl(),
      semanaSelectManual: new FormControl(),
      wcSelect: new FormControl(),
      wcSelectManual: new FormControl(),
      estatusSelect: new FormControl(),
      filterInput: new FormControl(),
      filterInputFac: new FormControl(),
      filterInputRec: new FormControl(),
    });
  }
  userInformation: UserInformation | null = null;
  profileUser: string | null = null;
  filterValue: string = '';
  filterValueFac: string = '';
  filterValueRec: string = '';
  bandera: boolean = true;
  selectAllCheckbox = new FormControl(false); // Control del checkbox en el encabezado
  seleccion: boolean = false;

  loadReconcileData(): void {
    this.reconcile_claims.getReconcile().subscribe((data: reconciledto) => {
      this.headers = new MatTableDataSource<header_claim_dto>(data.header);
      this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(
        data.reconcileClaim
      );
    });
  }

  loadNoReconcileData(): void {
    this.reconcile_claims
      .getNoReconcile(
        this.selectedDistribuidorManual,
        this.selectedYearManual,
        this.selectedWCManual,
        this.selectedWeekManual
      )
      .subscribe((data: ReclamosnoCon[]) => {
        this.ReclamosnoCon = new MatTableDataSource<ReclamosnoCon>(data);
        this.todosLosReclamos = new MatTableDataSource<ReclamosnoCon>(data);
        this.ReclamosnoCon.paginator = this.paginatorRec;
      });
  }

  loadNoReconcileDataFac(): void {
    this.reconcile_claims
      .getNoReconcileFac(
        this.selectedDistribuidorManual,
        this.selectedYearManual
      )
      .subscribe((data: FacturasNoCon[]) => {
        this.FacturasNoCon = new MatTableDataSource<FacturasNoCon>(data);
        this.FacturasNoCon.paginator = this.paginatorFac;
      });
  }
  getClaimsByHeaderId(headerId: number): reconcile_claim_dto[] {
    return this.reconcile_claim.data.filter((claim) => claim.id === headerId);
  }
  getClaimsForHeader(headerId: number): reconcile_claim_dto[] {
    return this.reconcile_claim.data.filter((claim) => claim.id === headerId);
  }

  ngOnInit(): void {
    this.loadDealers();
    this.selectedDistribuidor = 0;
    this.selectedDistribuidorManual = 0;
    this.selectedDistribuidorManualSelection = 0;
    this.selectedBranch = -1;
    this.loadYears();
    this.loadStatus();
    this.selectedStatus = 0;
    this.userInformation = this.currentAccessService.getUserInformation();
    this.profileUser = this.userInformation.roolName;
    this.loadWcs();
    this.selectedWC = 0;
    this.selectedWCManual = 0;
    this.loadDealersUnReconciledClaims();
  }

  ngAfterViewInit() {
    this.headers.paginator = this.paginator;
    this.FacturasNoCon.paginator = this.paginatorFac;
    this.ReclamosnoCon.paginator = this.paginatorRec;
  }
  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
    });
  }
  loadDealersUnReconciledClaims(){
    this.selectService.GetDealersUnReconciledClaims().subscribe((data) => {
      this.listDistribuidoresUnreconciledClaims = data;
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
    this.selectService.GetStatusWRecon().subscribe((data) => {
      this.listStatus = data;
    });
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
    this.reconcile_claims
      .getReconcilefilt(
        this.selectedDistribuidor,
        this.selectedBranch,
        this.selectedYear,
        this.selectedWeek,
        this.selectedStatus,
        this.selectedWC
      )
      .subscribe((data: reconciledto) => {
        this.headers = new MatTableDataSource<header_claim_dto>(data.header);
        this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(
          data.reconcileClaim
        );
        this.headers.paginator = this.paginator;
        this.isExportEnabled = this.headers.data.length > 0 ? false : true;
      });
  }

  btnFiltrarManual() {
    this.loadNoReconcileDataFac();
  }

  btnFiltrarManualReclamos() {
    this.loadNoReconcileData();
  }

  loadClaims() {
    this.reconcile_claims.getReconcile().subscribe((data: reconciledto) => {
      this.headers = new MatTableDataSource<header_claim_dto>(data.header);
      this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>(
        data.reconcileClaim
      );
      this.headers.paginator = this.paginator;
    });
  }
  initialLoad() {
    this.selectedDistribuidor = 0;
    this.selectedDistribuidorManual = 0;
    this.loadBranch();
    this.selectedBranch = -1;
    this.loadYears();
    this.selectedStatus = 0;
    this.selectedWC = 0;
    this.selectedWCManual = 0;
    this.headers.paginator = this.paginator;
    this.FacturasNoCon.paginator = this.paginatorFac;
    this.ReclamosnoCon.paginator = this.paginatorRec;
    this.filterValue = '';
    this.filterValueFac = '';
    this.filterValueRec = '';
    this.headers = new MatTableDataSource<header_claim_dto>([]);
    this.reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
    this.isExportEnabled = true;
  }
  applyfilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.headers.filter = filterValue.trim().toLowerCase();
    this.reconcile_claim.filter = filterValue.trim().toLowerCase();
  }

  applyfilterFac(event: Event) {
    const filterValueFac = (event.target as HTMLInputElement).value;
    this.FacturasNoCon.filter = filterValueFac.trim().toLowerCase();
  }

  applyfilterRec(event: Event) {
    const filterValueRec = (event.target as HTMLInputElement).value;
    this.ReclamosnoCon.filter = filterValueRec.trim().toLowerCase();
  }

  private checkboxes: NodeListOf<HTMLInputElement> | null = null;

  seleccionatodo(event: any) {
    this.seleccion = !this.seleccion;
    this.checkboxes = document.querySelectorAll('table .check-row');
    this.checkboxes?.forEach((checkbox) => {
      checkbox.checked = this.seleccion;
    });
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
  selectedIdsFac: number[] = [];
  selectedIdsRec: number[] = [];
  selectedIdFac: number = 0;

  toggleSelection(id: number, checked: boolean): void {
    if (checked) {
      if (!this.selectedIds.includes(id)) {
        this.selectedIds.push(id);
      }
    } else {
      this.selectedIds = this.selectedIds.filter(
        (selectedId) => selectedId !== id
      );
    }
  }

  toggleSingleSelection(id: number, checked: boolean, monto: number): void {
    if (checked) {
      this.selectedIdsFac = [id]; // solo uno seleccionado
      this.subtotalInvoice = monto;
      this.validamonto();
    } else {
      this.selectedIdsFac = []; // ninguno seleccionado
      this.subtotalInvoice = 0;
      this.disableForReconciliation = true;
    }
  }

  toggleAllSelection(checked: boolean): void {
    if (checked) {
      this.selectedIds = this.headers.data.map((h) => h.id);
    } else {
      this.selectedIds = [];
    }
  }

  isAllSelected(): boolean {
    return (
      this.selectedIds.length === this.headers.data.length &&
      this.headers.data.length > 0
    );
  }

  isSomeSelected(): boolean {
    return (
      this.selectedIds.length > 0 &&
      this.selectedIds.length < this.headers.data.length
    );
  }

  procesarSeleccionados(): void {
    const seleccionados = this.selectedIds;
    if (seleccionados.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin selección',
        text: 'Por favor seleccionar al menos un elemento para aprobar',
      });
      return;
    }

    let observables = this.selectedIds.map((id) =>
      this.reconcile_claims.setApproveRec(id)
    );

    forkJoin(observables).subscribe((responses) => {
      let allSuccess = responses.every((response) => response.success);

      if (allSuccess) {
        this.bandera = true;
        this.showSuccess();
        this.btnFiltrar();
      } else {
        this.bandera = false;
        this.showError();
      }
    });
  }
  onYearChange(yearId: number) {
    this.selectedYear = this.stateForm.get('yearSelect')?.getRawValue();
    this.loadWeeks();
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
  procesarSeleccionadosNoCon(): void {
    Swal.fire({
      title: '¿Estás seguro que deseas aceptar?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Aceptar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.reconcile_claims
          .setApproveClaimManual(
            this.selectedIdsFac[0],
            this.selectedIdsRec.join(',')
          )
          .subscribe((response) => {
            if (response.success) {
              this.showSuccess();

              this.stateForm.get('filterInputRec')?.disable();
              this.stateForm.get('filterInputRec')?.enable();

              this.filterValueFac = '';
              this.filterValueRec = '';

              this.selectedIdsFac = [];
              this.selectedIdsRec = [];

              this.subtotalClaims = 0;
              this.subtotalInvoice = 0;

              this.selectedDistribuidorManual = this.selectedDistribuidorManualSelection;
              this.loadOnSelection(true);
            } else {
              this.showError();
            }
          });
      }
    });
  }

  /* LJA*/
  showAlertMatch() {
    Swal.fire({
      icon: 'info',
      title: 'Atención',
      text: 'Para realizar el proceso de conciliación manual es necesario seleccionar un distribuidor.',
      confirmButtonText: 'Entendido',
      allowOutsideClick: false,
    });
  }
  tabIndexActive: number = 0;
  showAlertMatchBoolean: boolean = true;

  onChangeTab(event: MatTabChangeEvent): void {
    const tabIndex = event.index;
    this.tabIndexActive = tabIndex;
    if (this.tabIndexActive === 1) {
      if (this.showAlertMatchBoolean) {
        this.showAlertMatch();
        this.loadYearsManual();
        this.disableControlsManual();
        this.showAlertMatchBoolean = false;
      }
    }
  }

  loadOnSelection(all: boolean) {
    if (this.selectedDistribuidorManual && this.selectedDistribuidorManual !== 0) {
      if (all) {
        this.reconcile_claims
          .getNoReconcileFac(
            this.selectedDistribuidorManual,
            this.selectedYearManual
          )
          .subscribe((data: FacturasNoCon[]) => {
            this.FacturasNoCon = new MatTableDataSource<FacturasNoCon>(data);
            this.FacturasNoCon.paginator = this.paginatorFac;
          });
      }
      this.reconcile_claims
        .getNoReconcile(
          this.selectedDistribuidorManual,
          this.selectedYearManual,
          this.selectedWCManual,
          this.selectedWeekManual
        )
        .subscribe((data: ReclamosnoCon[]) => {
          this.ReclamosnoCon = new MatTableDataSource<ReclamosnoCon>(data);
          this.todosLosReclamos = new MatTableDataSource<ReclamosnoCon>(data);
          console.log(this.ReclamosnoCon);
          this.ReclamosnoCon.paginator = this.paginatorRec;
        });
    }
  }

  onChangeDistribuidorManual(id: number) {
    this.selectedDistribuidorManualSelection = id;
    this.selectedDistribuidorManual = id;
    this.validaSeleccionDistribuidor();
  }

  validaSeleccionDistribuidor() {
    this.enableControlsManual();
    if (this.selectedDistribuidorManual === 0) {
      this.disableControlsManual();
    }
    this.loadOnSelection(true);
  }

  disableControlsManual() {
    this.stateForm.get('yearSelectManual')?.disable();
    this.stateForm.get('semanaSelectManual')?.disable();
    this.stateForm.get('wcSelectManual')?.disable();
  }

  enableControlsManual() {
    this.stateForm.get('yearSelectManual')?.enable();
    this.stateForm.get('semanaSelectManual')?.enable();
    this.stateForm.get('wcSelectManual')?.enable();
  }

  onChangeYearManual(id: number) {
    this.selectedYearManual = id;
    this.loadOnSelection(true);
  }

  onChangeSemanaManual(id: number) {
    this.selectedWeekManual = id;
    this.loadOnSelection(false);
  }

  onChangeWCManual(id: number) {
    this.selectedWCManual = id;
    this.loadOnSelection(false);
  }

  cleanConciliationManual() {
    this.loadDealersUnReconciledClaims();
    this.FacturasNoCon = new MatTableDataSource<FacturasNoCon>([]);
    this.ReclamosnoCon = new MatTableDataSource<ReclamosnoCon>([]);
    this.selectedDistribuidorManual = 0;
    this.validaSeleccionDistribuidor();
    this.subtotalClaims = 0;
    this.subtotalInvoice = 0;
    this.isCollapsedManual = true;
    this.selectedIdsFac = [];
    this.selectedIdsRec = [];
    this.selectedIdFac = 0;
    this.filterValueRec = '';
    this.filterValueFac = '';
  }

  loadYearsManual() {
    this.selectService.getYears().subscribe((data) => {
      this.listYearsManual = data;
      this.setValueYearManual();
      this.loadWeeksManual();
    });
  }

  setValueYearManual() {
    const currentYear = new Date().getFullYear();
    const found = this.listYearsManual.find(
      (y) => y.value.toString() === currentYear.toString()
    );

    this.stateForm
      .get('yearSelectManual')
      ?.setValue(found ? currentYear.toString() : '0');
    this.selectedYearManual = currentYear;
  }

  loadWeeksManual() {
    this.selectService
      .getWeeksByYear(this.selectedYearManual)
      .subscribe((data) => {
        this.listWeeksManual = data;
        this.selectedWeekManual = 0;
      });
  }
  isCollapsedManual: boolean = true;
  showInvoices: boolean = true;

  toggleCollapseManual() {
    this.isCollapsedManual = !this.isCollapsedManual;
  }

  toggleSelectionRec(id: number, checked: boolean, monto: number): void {
    if (checked) {
      if (!this.selectedIdsRec.includes(id)) {
        this.selectedIdsRec.push(id);
      }
    } else {
      this.selectedIdsRec = this.selectedIdsRec.filter(
        (selectedIdsRec) => selectedIdsRec !== id
      );
      if (this.selectedIdsRec.length === 0) {
        this.mostrarSoloSeleccionados = false;
        this.limpiarFiltroSeleccionados();
        this.stateForm.get('filterInputRec')?.enable();
      } else {
        this.mostrarSoloSeleccionados = true;
      }
    }
    this.recalcularSubtotalClaims();
    this.validamonto();
  }

  recalcularSubtotalClaims(): void {
    const data = this.ReclamosnoCon.data;

    this.subtotalClaims = this.selectedIdsRec
      .map((id) => {
        const reclamo = data.find((r) => r.id === id);
        return reclamo ? reclamo.subtotal : 0;
      })
      .reduce((acc, curr) => acc + curr, 0);

    this.subtotalClaims = this.redondear(this.subtotalClaims);
  }

  redondear(valor: number): number {
    return Math.round(valor * 100) / 100;
  }

  validamonto() {
    this.disableForReconciliation =
      Math.abs(this.subtotalInvoice - this.subtotalClaims) >= 1;
  }

  toggleSelectionFac(id: number, checked: boolean): void {
    if (checked) {
      this.selectedIdFac = id;
      if (!this.selectedIdsFac.includes(id)) {
        this.selectedIdsFac.push(id);
      }
    } else {
      this.selectedIdFac = 0;
      this.selectedIdsFac = this.selectedIdsFac.filter(
        (selectedIdsFac) => selectedIdsFac !== id
      );
    }
  }
  mostrarSoloSeleccionados: boolean = false;

  filtrarReclamosSeleccionados() {
    const idsSeleccionados = this.selectedIdsRec;

    this.ReclamosnoCon.filterPredicate = (
      data: ReclamosnoCon,
      filter: string
    ) => {
      //const ids = JSON.parse(filter) as number[];
      return idsSeleccionados.includes(data.id);
    };

    this.ReclamosnoCon.filter = JSON.stringify(idsSeleccionados);
  }

  toggleFiltroSeleccionados() {
    this.mostrarSoloSeleccionados = !this.mostrarSoloSeleccionados;

    if (this.mostrarSoloSeleccionados) {
      this.filtrarReclamosSeleccionados();
      this.stateForm.get('filterInputRec')?.disable();
    } else {
      this.limpiarFiltroSeleccionados();
      this.stateForm.get('filterInputRec')?.enable();
    }
  }

  textoFiltro: string = '';
  limpiarFiltroSeleccionados() {
    this.ReclamosnoCon = this.todosLosReclamos;
    this.ReclamosnoCon.filter = this.filterValueRec;
  }

  mostrarInfoFiltros() {
    Swal.fire({
      icon: 'info',
      title: 'Aplicación de filtros',
      html: ` 
      <div style="text-align: left;"> 
        <p><strong>Distribuidor</strong> y <strong>Año</strong> aplican a <u>Facturas</u> y <u>Reclamos</u>.</p> 
        <p><strong>Semana</strong> y <strong>Código de garantía</strong> aplican solo a <u>Reclamos</u>.</p> 
      </div> 
    `,
      confirmButtonText: 'Entendido',
      width: 500,
    });
  }
}
