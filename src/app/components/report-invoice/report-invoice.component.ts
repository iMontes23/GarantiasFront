import {
  AfterViewInit,
  booleanAttribute,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { SelectService } from '../../services/select.service';
import { WarrantyService } from '../../services/warranty.service';
import { optionselectdto } from '../../models/option-select-dto';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormControl,
  FormsModule,
} from '@angular/forms';
import { claimdto } from '../../models/claim-dto';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { UserInformation } from '../../utilerias/model/user-information';
import { CurrentAccessService } from '../../services/current-access.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import * as XLSX from 'xlsx';
import { MatTooltipModule } from '@angular/material/tooltip';
import Swal from 'sweetalert2';
import { reportclaiminvoicedto } from '../../models/report-claim-invoice-dto';
import { fileprocessdto } from '../../models/file-process-dto';
import { MatButtonModule } from '@angular/material/button';
import { ClaimsService } from '../../services/claims.service';

@Component({
  selector: 'app-report-invoice',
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
    MatTooltipModule,
    FormsModule,
    MatButtonModule,
  ],
  templateUrl: './report-invoice.component.html',
  styleUrl: './report-invoice.component.css',
  animations: [
    trigger('fadeInOut', [
      state('visible', style({ opacity: 1, transform: 'scale(1)' })),
      state('hidden', style({ opacity: 0, transform: 'scale(0.95)' })),
      transition('visible <=> hidden', [animate('200ms ease-in-out')]),
    ]),
  ],
})
export class ReportInvoiceComponent implements OnInit, AfterViewInit {
  @ViewChild('paginator') paginator!: MatPaginator;
  @ViewChild('paginatorOne') paginatorOne!: MatPaginator;
  @ViewChild('paginatorInfo') paginatorInfo!: MatPaginator;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  stateForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private warrantyService: WarrantyService,
    private currentAccessService: CurrentAccessService,
    private claimsService: ClaimsService
  ) {
    this.stateForm = this.fb.group({
      distribuidorSelect: new FormControl(),
      sucursalSelect: new FormControl(),
      semanaSelect: new FormControl(),
      wcSelect: new FormControl(),
      estatusSelect: new FormControl(),
      yearSelect: new FormControl(),
      filterInput: new FormControl(),
    });
  }
  isCollapsed = true;

  userInformation: UserInformation | null = null;
  profileUser: string | null = null;
  filterValue: string = '';

  data: any[] = [];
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

  listMultipleMatDataSource = new MatTableDataSource<claimdto>([]);
  dataSourceOneToOne = new MatTableDataSource<claimdto>([]);
  listDatasourceInfo = new MatTableDataSource<claimdto>([]);

  editingRow: any = {};

  NOMBRELABEL: string = 'Informar factura manual';
  toolTipFiltros: string =
    'Estos filtros aplican únicamente a las pestañas Informar factura manual y Facturas informadas';

  displayedColumnsMC: string[] = [
    'id',
    'delaer',
    'branch',
    'weekMonthYear',
    'claim',
    'vin',
    'wc',
    'description',
    'subtotal',
    'idPortal',
    'factura',
    'acuse',
    'comentarios',
  ];
  displayedColumns: string[] = [
    'id',
    'dealer',
    'branch',
    'weekMonthYear',
    'claim',
    'vin',
    'wc',
    'description',
    'subtotal',
    'idPortal',
    'factura',
    'acuse',
    'status',
    'actions',
  ];
  displayedColumnsInfo: string[] = [
    'id',
    'delaer',
    'branch',
    'weekMonthYear',
    'claim',
    'vin',
    'wc',
    'description',
    'subtotal',
    'idPortal',
    'factura',
    'acuse',
    'status',
  ];
  excelData: any[] = [];
  isButtonProcessEnabled = false;
  isButtonProcessTableEnabled = false;
  fileName: string = '';
  rowsFile: number = 0;
  ngOnInit(): void {
    this.loadDealers();
    this.selectedDistribuidor = 0;
    this.selectedBranch = -1;
    this.loadYears();
    //this.loadWeeks();
    this.selectedWeek = 0;
    this.loadStatus();
    this.selectedStatus = 0;
    this.userInformation = this.currentAccessService.getUserInformation();
    this.profileUser = this.userInformation.roolName;
    if (this.profileUser === 'Administrador') {
      this.NOMBRELABEL = 'Reclamos no conciliados';
      this.toolTipFiltros = 'Reclamos no conciliados';
      this.isDisabledControls = false;
      this.tabIndexActive = 1;
    } else {
      this.NOMBRELABEL = 'Informar factura manual';
    }
    this.loadWcs();
    this.selectedWC = 0;
    this.disabledEnabledControls(true);
  }

  ngAfterViewInit() {
    this.listMultipleMatDataSource.paginator = this.paginator;
    this.dataSourceOneToOne.paginator = this.paginatorOne;
    this.listDatasourceInfo.paginator = this.paginatorInfo;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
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

  loadDealers() {
    this.selectService.getDealers().subscribe((data) => {
      this.listDistribuidores = data;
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
    this.selectService.GetStatusOfReportedClaims().subscribe((data) => {
      this.listStatus = data;
    });
  }
  isFileProcess(fileaName: string) {
    let response = false;
    this.warrantyService
      .getFileProcessLog(fileaName)
      .subscribe((response) => { });
    return response;
  }

  async asyncIsFileProcess(fileName: string): Promise<fileprocessdto | null> {
    try {
      const response = await this.warrantyService
        .getFileProcessLog(fileName)
        .toPromise();
      return response ?? null;
    } catch (error) {
      console.error('Error en isFileProcess', error);
      return null;
    }
  }
  initialStateListMultiple() {
    this.listMultipleMatDataSource = new MatTableDataSource<claimdto>([]);
    this.fileName = '';
    //this, (this.rowsFile = 0);
    this.rowsFile = 0;
    this.fileInput.nativeElement.value = '';
  }
  async onFileChange(event: any) {
    this.isButtonProcessEnabled = false;
    const file = event.target.files[0];

    this.fileName = '';
    this.rowsFile = 0;

    if (file) {
      const fileResponse = await this.asyncIsFileProcess(file.name);
      if (fileResponse && fileResponse.success) {
        Swal.fire({
          icon: 'warning',
          title: 'Archivo ya procesado',
          text: `El archivo "${fileResponse.fileName}" ya ha sido procesado con ${fileResponse.records} registros.`,
          confirmButtonText: 'Aceptar',
        });
        this.initialStateListMultiple();
      } else {
        this.fileName = file.name;
        const reader = new FileReader();
        reader.onload = (e: any) => {
          const binaryStr = e.target.result;
          const workbook: XLSX.WorkBook = XLSX.read(binaryStr, {
            type: 'binary',
          });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          this.excelData = XLSX.utils.sheet_to_json(sheet);
          const jsonData: any[] = XLSX.utils.sheet_to_json(
            workbook.Sheets[sheetName]
          );
          const data = XLSX.utils.sheet_to_json(sheet);

          const claims: claimdto[] = [];

          let isValid = jsonData.length > 0;
          jsonData.forEach((row) => {
            const claim = new claimdto();

            claim.id = row['Id'] || 0;
            claim.weekMonthYear = row['Semana'] || '';
            claim.weekMonth = this.toNumber(row['Semana']);
            claim.gfx = row['GFX'] || '';
            claim.dealer = row['Distribuidor'] || '';
            claim.branch = row['Sucursal'] || '';
            claim.description = row['Descripcion'] || '';
            claim.vin = row['VIN'] || '';
            claim.wc = row['WC'] || '';
            claim.subtotal = this.toNumber(row['Subtotal']);
            claim.iva = this.toNumber(row['IVA']);
            claim.total = this.toNumber(row['Total']);
            claim.status = row['Estatus'] || '';
            claim.idPortal = this.toNumber(row['Id Portal']);
            claim.factura = row['Factura'];
            claim.acuse = row['Acuse'] || '';
            claim.claim = row['Reclamo'];
            claim.file = file.name;
            // Validaciones para campos obligatorios
            if (!claim.id) {
              claim.status = 'El campo "Id" está vacío o es inválido.';
              isValid = false;
            } else if (!claim.idPortal) {
              claim.status = 'El campo "Id Portal" está vacío o es inválido.';
              isValid = false;
            } else if (!claim.acuse) {
              claim.status = 'El campo "Acuse" está vacío o es inválido.';
              isValid = false;
            } else if (!claim.factura) {
              claim.status = 'El campo "Factura" está vacío o es inválido.';
              isValid = false;
            } else {
              claim.status = '';
            }

            claims.push(claim);
          });
          this.listMultipleMatDataSource.data = claims;
          this.listMultipleMatDataSource.paginator = this.paginator;
          this.rowsFile = claims.length;
          // Bloquear o habilitar el botón "Procesar"
          if (isValid) {
            // this.isButtonEnabled = true;
            this.isButtonProcessEnabled = true;
          } else {
            Swal.fire({
              icon: 'warning',
              title: '¡Revisa el archivo!',
              text: 'El documento Excel contiene valores faltantes en campos clave como "ID Portal", "Acuse" o "Factura". Por favor, verifica los datos y vuelve a cargar el archivo.',
              confirmButtonText: 'Aceptar',
              confirmButtonColor: '#FF7144',
            });
          }
        };
        reader.readAsBinaryString(file);
      }
    }
  }
  private toNumber(value: any): number {
    if (value === undefined || value === null || value === '') return 0;
    const num = parseFloat(value);
    return isNaN(num) ? 0 : num;
  }
  btnAprobar(element: any) { }

  btnRechazar(element: any) { }

  btnDeshacer(element: any) { }

  procesarArchivo(): void {
    Swal.fire({
      title: '¿Estás seguro de procesar este archivo?',
      text: `Nombre del archivo: ${this.fileName}\nRegistros a procesar: ${this.rowsFile}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, procesar',
      cancelButtonText: 'Cancelar',
      allowOutsideClick: false,
      preConfirm: () => {
        // Si el usuario confirma, continuar con el proceso return true;
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Procesando...',
          text: 'Por favor espera mientras se procesa el archivo.',
          icon: 'info',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        let reportClaimInvoiceList: reportclaiminvoicedto[] =
          this.listMultipleMatDataSource.data.map((item) => {
            return new reportclaiminvoicedto(
              0,
              item.id,
              item.idPortal,
              item.factura,
              item.acuse,
              item.file
            );
          });

        this.warrantyService
          .setInvoiceToClaim(reportClaimInvoiceList)
          .subscribe((response) => {
            Swal.close();
            if (response.success) {
              this.isButtonProcessEnabled = false;
              Swal.fire({
                title: '¡Éxito!',
                text: 'Los datos de la factura han sido registrados correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar',
              });
              this.loadClaims();
            } else {
              Swal.fire({
                title: 'Error',
                text: 'Hubo un problema al procesar el archivo.',
                icon: 'error',
                confirmButtonText: 'Cerrar',
              });
            }
          });
      } else {
      }
    });
  }

  loadClaims() {
    let estatusID = this.profileUser === 'Administrador' ? 6 : 2;
    if (this.tabIndexActive === 1 || this.tabIndexActive === 0) {
      this.claimsService
        .getClaimsToReport(
          this.selectedDistribuidor,
          this.selectedBranch,
          estatusID,
          this.selectedYear,
          this.selectedWeek,
          ''
        )
        .subscribe((data) => {
          this.dataSourceOneToOne = new MatTableDataSource<claimdto>(data);
          this.dataSourceOneToOne.paginator = this.paginatorOne;
        });
    }
    if (this.tabIndexActive === 2 || this.tabIndexActive === 0) {
      this.claimsService
        .getInformedClaims(
          this.selectedDistribuidor,
          this.selectedBranch,
          this.selectedStatus,
          this.selectedYear,
          this.selectedWeek,
          ''
        )
        .subscribe((data) => {
          this.listDatasourceInfo = new MatTableDataSource<claimdto>(data);
          this.listDatasourceInfo.paginator = this.paginatorInfo;
        });
    }
  }

  startEditing(row: claimdto): void {
    this.editingRow = { ...row }; // Copia para edición
  }

  // saveChanges(row: claimdto): void {
  //   if (this.editingRow) {
  //     this.isButtonProcessTableEnabled = this.hasValidInvoices();
  //     Object.assign(row, this.editingRow); // Guarda los cambios
  //     this.editingRow = null; // Cierra edición
  //   }
  // }
  saveChanges(row: claimdto): void {
    if (this.editingRow) {
      // if (
      //   row.idPortal !== this.editingRow.idPortal ||
      //   row.factura !== this.editingRow.factura ||
      //   row.acuse !== this.editingRow.acuse
      // ) {
        row.isModified = true;
      //}

      Object.assign(row, this.editingRow);
      this.editingRow = null;

      this.isButtonProcessTableEnabled = this.hasValidInvoices();
    }
  }
  cancelEditing(): void {
    this.editingRow = null;
  }

  editRow(element: claimdto) {
    // this.editingRow = { ...element};
    this.editingRow = element;
  }

  processOneToOne() {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Se procederá a procesar los datos capturados`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, procesar',
      cancelButtonText: 'Cancelar',
      allowOutsideClick: false,
      preConfirm: () => {
        // Si el usuario confirma, continuar con el proceso return true;
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Procesando...',
          text: 'Por favor espera mientras se procesa los registros.',
          icon: 'info',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        let reportClaimInvoiceList: reportclaiminvoicedto[] =
          this.dataSourceOneToOne.data
            .filter(
              (item) =>
                item.isModified && item.idPortal && item.factura && item.acuse && item.subtotal
            )
            .map((item) => {
              return new reportclaiminvoicedto(
                0,
                item.id,
                item.idPortal,
                item.factura ? item.factura.toString() : '',
                item.acuse,
                item.file,
                item.subtotal
              );
            });
        // if (reportClaimInvoiceList.length === 0) {
        //   Swal.fire('Atención', 'No hay registros modificados para procesar.', 'warning');
        //   return;
        // }
        this.warrantyService
          .setInvoiceToClaimOne(reportClaimInvoiceList)
          .subscribe((response) => {
            Swal.close();
            if (response.success) {
              this.isButtonProcessEnabled = false;
              this.dataSourceOneToOne.data.forEach(item => item.isModified = false);
              Swal.fire({
                title: '¡Éxito!',
                text: 'Los datos de la factura han sido registrados correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar',
              });
              this.loadClaims();
            } else {
              Swal.fire({
                title: 'Error',
                text: 'Hubo un problema al procesar el archivo.',
                icon: 'error',
                confirmButtonText: 'Cerrar',
              });
            }
          });
      }
    });
  }
  /*Nuevas variables*/
  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;
  weekRangeTooltip: string = '';
  lastWcSelection: number[] = [];
  isExportEnabled: boolean = true;
  /*Nuevos eventos*/
  onYearChange(yearId: number) {
    this.selectedYear = this.stateForm.get('yearSelect')?.getRawValue();
    this.loadWeeks();
  }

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

  validateToExport() {
    this.isExportEnabled = true;

    if (
      Number(this.selectedStatus) === 2 &&
      this.listDatasourceInfo.data.length > 0
    ) {
      this.isExportEnabled = false;
      this.loadClaims();
    }
  }
  btnFiltrar() {
    const selectedValue = this.stateForm.get('distribuidorSelect')?.value;
    this.filterValue = '';
    this.loadClaims();
  }

  initialLoad() {
    if (this.tabIndexActive === 0) {
      this.initialStateListMultiple();
      this.reinitalProcessFile();
    } else {
      if (this.tabIndexActive === 1) {
        this.selectedDistribuidor = 0;
        this.selectedBranch = -1;
        this.selectedWeek = 0;
        //this.selectedStatus = 0;
        const control = this.stateForm.get('wcSelect');
        control?.setValue([0]);
        this.dataSourceOneToOne = new MatTableDataSource<claimdto>([]);

        this.isButtonProcessTableEnabled = false;
      } else {
        this.selectedDistribuidor = 0;
        this.selectedBranch = -1;
        this.selectedWeek = 0;
        this.selectedStatus = 0;
        this.listDatasourceInfo = new MatTableDataSource<claimdto>([]);
      }
    }

    //this.setValueYear();
  }

  applyfilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.listDatasourceInfo.filter = filterValue.trim().toLowerCase();

    this.dataSourceOneToOne.filter = filterValue.trim().toLowerCase();

    const filteredClaims: claimdto[] = this.listDatasourceInfo.filteredData;

    this.listMultipleMatDataSource.filter = filterValue.trim().toLowerCase();
  }

  hasValidInvoices(): boolean {
    return this.dataSourceOneToOne.data.some(
      (item) => item.idPortal && item.factura && item.acuse && item.subtotal
    );
  }

  isDisabledControls: boolean = true;
  tabIndexActive: number = 0;

  onChangeTab(event: MatTabChangeEvent): void {
    console.log(event.index);
    const tabIndex = event.index;
    this.tabIndexActive = tabIndex;
    if (tabIndex === 1 || tabIndex === 2) {
      this.isDisabledControls = false;
    }
    else {
      this.isDisabledControls = true;
    }

    this.disabledEnabledControls(this.isDisabledControls);
  }

  disabledEnabledControls(isDisabledControls: boolean): void {
    if (isDisabledControls) {
      this.stateForm.get('distribuidorSelect')?.disable();
      this.stateForm.get('sucursalSelect')?.disable();
      this.stateForm.get('semanaSelect')?.disable();
      this.stateForm.get('wcSelect')?.disable();
      this.stateForm.get('estatusSelect')?.disable();
      this.stateForm.get('yearSelect')?.disable();
    } else {
      this.stateForm.get('distribuidorSelect')?.enable();
      this.stateForm.get('sucursalSelect')?.enable();
      this.stateForm.get('semanaSelect')?.enable();
      this.stateForm.get('wcSelect')?.enable();
      this.stateForm.get('estatusSelect')?.enable();
      this.stateForm.get('yearSelect')?.enable();
    }
    if (this.tabIndexActive === 1) {
      this.stateForm.get('estatusSelect')?.disable();
    }
  }

  reinitalProcessFile(): void {
    this.excelData = [];
    this.isButtonProcessEnabled = false;
    this.fileName = '';
    this.rowsFile = 0;
  }
}
