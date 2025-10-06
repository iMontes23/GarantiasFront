import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { optionselectdto } from '../../models/option-select-dto';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { claimdto } from '../../models/claim-dto';
import { SelectionModel } from '@angular/cdk/collections';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { SelectService } from '../../services/select.service';
import { CurrentAccessService } from '../../services/current-access.service';
import { UserInformation } from '../../utilerias/model/user-information';
import { ClaimsService } from '../../services/claims.service';
import Swal from 'sweetalert2';
import { ConversionReclamoModalComponent } from '../conversion-reclamo-modal/conversion-reclamo-modal.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { WarrantyService } from '../../services/warranty.service';
import { forkJoin } from 'rxjs';
import { claimconvertdto } from '../../models/claim-convert-dto';
import { Utilerias } from '../../utilerias/utileria';

@Component({
  selector: 'app-conversion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatCardModule, MatInputModule, MatSelectModule, MatTooltipModule, MatIconModule,
    MatButtonModule, MatTabsModule, MatTableModule, MatCheckboxModule, MatPaginatorModule],
  templateUrl: './conversion.component.html',
  styleUrl: './conversion.component.css'
})
export class ConversionComponent implements OnInit {
  @ViewChild("pagClaims") pagClaims!: MatPaginator;
  @ViewChild("pagConvertedClaims") pagConvertedClaims!: MatPaginator;
  @ViewChild("sortClaims") sortClaims!: MatSort;
  /*
  @ViewChild('paginator') paginator!: MatPaginator;
    @ViewChild('paginatorOne') paginatorOne!: MatPaginator;
    @ViewChild('paginatorInfo') paginatorInfo!: MatPaginator;
    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>; 
    */
  stateForm: FormGroup;
  isCollapsed: boolean = true;


  listDistribuidores: optionselectdto[] = [];
  selectedDistribuidor: number | null = null;

  listBranch: optionselectdto[] = [];
  selectedBranch: number | null = null;

  listWeeks: optionselectdto[] = [];
  selectedWeek: number | null = null;

  listStatus: optionselectdto[] = [];
  selectedStatus: number | null = null;

  listYears: optionselectdto[] = [];
  selectedYear: number | null = null;

  weekRangeTooltip: string = '';
  filterValue: string = '';
  isDisabledControls: boolean = false;
  profileUser: string | null = null;

  displayedColumns: string[] = ['select', 'id', 'delaer', 'branch', 'country', 'year', 'weekYear', 'claim', 'vin', 'wc', 'description', 'subtotal', 'status', 'acciones',];
  displayedColumnsConvert: string[] = ['id', 'delaer', 'branch', 'country', 'year', 'weekYear', 'claim', 'vin', 'wc', 'description', 'fecha', 'subtotalUSD', 'tipoCambio', 'subtotal', 'status',];

  listMatDataSource = new MatTableDataSource<claimdto>([]);
  listConvertMatDataSource = new MatTableDataSource<claimconvertdto>([]);
  selection = new SelectionModel<claimdto>(true, []);

  userInformation: UserInformation | null = null;

  readonly dialog = inject(MatDialog);

  constructor(
    private fb: FormBuilder,
    private selectService: SelectService,
    private currentAccessService: CurrentAccessService,
    private claimsService: ClaimsService,
    private warrantyService: WarrantyService,
    public utils: Utilerias
  ) {
    this.stateForm = this.fb.group({
      distribuidorSelect: new FormControl(),
      sucursalSelect: new FormControl(),
      semanaSelect: new FormControl(),
      estatusSelect: new FormControl(),
      yearSelect: new FormControl(),
      filterInput: new FormControl(),
    });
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

  loadStatus() {
    this.selectService.GetStatusWarranty().subscribe((data) => {
      this.listStatus = data;
    });
  }


  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  onSelectChangeDealer(event: any) {
    this.loadBranch();
  }

  onYearChange(yearId: number) {
    /*this.selectedYear = this.stateForm.get('yearSelect')?.getRawValue();
    this.loadWeeks();*/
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
  validateToExport() {

  }

  applyfilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.listMatDataSource.filter = filterValue.trim().toLowerCase();
 
    this.listConvertMatDataSource.filter = filterValue.trim().toLowerCase();

  }

  btnFiltrar() {
    const selectedValue = this.stateForm.get('distribuidorSelect')?.value;
    this.filterValue = '';
    this.loadClaims();
  }

  loadClaims() {
    this.claimsService.getClaimsToConvert(
      this.selectedDistribuidor,
      this.selectedBranch,
      this.selectedStatus,
      this.selectedYear,
      this.selectedWeek
    )
      .subscribe((data) => {
        this.listMatDataSource = new MatTableDataSource<claimdto>(data);
        this.listMatDataSource.paginator = this.pagClaims;
        this.listMatDataSource.sort = this.sortClaims;
      });

      this.claimsService.getConvertedClaim(
      this.selectedDistribuidor,
      this.selectedBranch,
      this.selectedStatus,
      this.selectedYear,
      this.selectedWeek
    )
      .subscribe((data) => {
        this.listConvertMatDataSource = new MatTableDataSource<claimconvertdto>(data);
        this.listConvertMatDataSource.paginator = this.pagConvertedClaims;
        this.listConvertMatDataSource.sort = this.sortClaims;
      });
    this.selection.clear();
  }

  initialLoad() {
    this.selectedDistribuidor = 0;
    this.selectedBranch = -1;
    this.selectedWeek = 0;
    this.selectedDistribuidor = 0;
    this.selectedBranch = -1;
    this.selectedWeek = 0;
    this.selectedStatus = 0;
    this.listMatDataSource = new MatTableDataSource<claimdto>([]);
    this.listConvertMatDataSource = new MatTableDataSource<claimconvertdto>([]);
  }

  onChangeTab(event: MatTabChangeEvent): void {
  }

  procesarSeleccionados() {
    const seleccionados = this.selection.selected;
    if (seleccionados.length === 0) {
      Swal.fire({ icon: 'warning', title: 'Sin selección', text: 'Por favor seleccionar al menos un reclamo para la conversión de DLS a MXN' });
    }
    else {

      const dialogReff = this.dialog.open(ConversionReclamoModalComponent, {
        width: '400px',
      });

      dialogReff.afterClosed().subscribe((result) => {
        if (result) {
          const requests = seleccionados.map((element) =>
            this.claimsService.ConvertUSDToMXN(element.id, result.tipoCambio, result.fuente)
          );

          forkJoin(requests).subscribe((responses) => {
            const exitosos = responses.filter((r) => r.success).length;
            const fallidos = responses.length - exitosos;

            let mensaje = `${exitosos} reclamo(s) procesados correctamente.`;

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

  esSeleccionable(row: any): boolean {
    let response: boolean = false;
    if (this.profileUser === 'Administrador') {
      response = row.esProcesable === 1 || (row.cd_Status > 1 && row.cd_Status !== 9);
    }
    return response;
  }

  toggleSelection(row: any): void {
    if (this.esSeleccionable(row)) {
      this.selection.toggle(row);
    }
  }

  btnConvertir(element: any) {
    const dialogReff = this.dialog.open(ConversionReclamoModalComponent, {
      width: '400px',
    });

    dialogReff.afterClosed().subscribe((result) => {
      if (result) {
        this.claimsService.ConvertUSDToMXN(element.id, result.tipoCambio, result.fuente).subscribe((response) => {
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
