import { Component, inject } from '@angular/core';
import { DrmService } from '../../services/drm.service';
import { VisitRegistrationDTO } from '../../models/visit-registration-dto';
import { EntityDTO } from '../../models/entity-dto';
import { EntityTypeDTO } from '../../models/entity-type-dto';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { RouterModule } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { Constante } from '../../utilerias/constantes/constante';
import { map, Observable, startWith } from 'rxjs';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { UserInformation } from '../../utilerias/model/user-information';
import { CurrentAccessService } from '../../services/current-access.service';
import { UserGroupDTO } from '../../models/user-group-dto';
import Swal from 'sweetalert2';
import { MatSelectModule } from '@angular/material/select';
import { BranchDTO } from '../../models/branch-dto';
import { BranchService } from '../../services/branch.service';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-visit-registration',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatIcon,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatRadioModule,
    AsyncPipe,
    MatNativeDateModule,
    MatDatepickerModule,
    MatSelectModule
  ],
  templateUrl: './visit-registration.component.html',
  styleUrl: './visit-registration.component.scss'
})
export class VisitRegistrationComponent {

  visits: VisitRegistrationDTO[];
  entities: EntityDTO[];
  entityTypes: EntityTypeDTO[];
  userGroupDTO: UserGroupDTO[] | null = null;

  entitiesSelect: EntityDTO[];
  groupEntity: Observable<EntityDTO[]>;
  value = Constante.EMPTY;
  minDate: Date;
  maxDate: Date;
  selectedEntityType: EntityTypeDTO | null = null
  selectedEntity: EntityDTO | null = null

  userInformation: UserInformation;
  searchInput: FormControl = new FormControl('');

  branchs: BranchDTO[] = [];
  branchsByEntity: BranchDTO[] = [];

  private _formBuilder = inject(FormBuilder);
  stateForm = this._formBuilder.group({
    collaborator: '',
    selectionType: '',
    entityType: ['', [Validators.required]],
    reason: ['', [Validators.required]],
    dateField: ['', [Validators.required]],
    branch: ['']
  });

  constructor(
    private drmService: DrmService,
    private branchService: BranchService,
    private currentAccessService: CurrentAccessService
  ) {
    this.visits = [];
    this.entities = [];
    this.entityTypes = [];
    this.entitiesSelect = [];

    const today = new Date();
    this.maxDate = today;
    this.minDate = new Date(today);

    this.groupEntity = this.stateForm
      .get('entityType')!
      .valueChanges.pipe(
        startWith(''),
        map((value) => this.filterGroup(value || ''))
      )

    this.stateForm.get('selectionType')?.valueChanges.subscribe((selectedId) => {
      if (selectedId !== null) {
        const selectedEntityType = this.entityTypes.find(type => type.cd_Id === +selectedId);
        if (selectedEntityType) {

          this.selectedEntityType = selectedEntityType;
          this.filterType();
        }
      }
    });

    this.userInformation = this.currentAccessService.getUserInformation();
  }

  ngOnInit() {

    this.getEntityTypes();
    if (this.userInformation) {
      this.stateForm.patchValue({
        collaborator: `${this.userInformation.name} ${this.userInformation.apPaterno} 
        ${this.userInformation.apMaterno ? this.userInformation.apMaterno : ""}`
      });
      this.stateForm.get('collaborator')?.disable();
    }
  }

  getParam() {
    this.drmService.getParam("DAYS_AFTER_FOR_VISIT_REGISTRATION").subscribe(response => {

      const today = new Date();
      let integerValue: number = parseInt(response ? response.nb_valor : "7", 10);
      this.minDate.setDate(today.getDate() - integerValue);
    });
  }

  getGroup() {
    this.drmService.getGroup().subscribe(response => {
      this.userGroupDTO = response;
      this.getParam();
    });
  }

  getEntities() {
    this.drmService.getAllEntities().subscribe(response => {
      this.entities = response;
      this.filterType();
      this.getGroup();
    }, () => {
    });
  }

  getEntityTypes() {
    this.drmService.getAllEntityTypes().subscribe(response => {
      this.getEntities();
      this.entityTypes = response;
      if (this.selectedEntityType === null && this.entityTypes.length > 0) {
        this.selectedEntityType = this.entityTypes[0];
        this.stateForm.patchValue({
          selectionType: this.selectedEntityType.cd_Id.toString()
        });
      }
    }, () => {
    });
  }

  private filterType() {
    this.entitiesSelect = this.entities
      .filter(entity =>
        entity.tp_TipoEntidad === this.selectedEntityType?.cd_Id
      );
  }

  private filterGroup(value: string): EntityDTO[] {
    if (value) {
      return this.entitiesSelect
        .filter(entity =>
          entity.nb_Nombre.toLowerCase().includes(value.toLowerCase()) &&
          entity.tp_TipoEntidad === this.selectedEntityType?.cd_Id
        );
    }
    return [];
  }

  onDateChange(event: MatDatepickerInputEvent<Date>) {
    const selectedDate = event.value;
    console.log('Fecha seleccionada');
    if (selectedDate) {
      // console.log('Fecha seleccionada:', selectedDate);
    }
  }

  onDatepickerClosed() {
    // Este evento se dispara cuando el datepicker se cierra
    console.log("Datepicker cerrado");
  }


  guardar() {
    let cd_Sucursal = this.stateForm.get('branch')?.value;

    if (this.userGroupDTO === null || this.userGroupDTO.length < 1) {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'El Usuario no esta asignado a un grupo.',
      });

      return;
    }

    if (!this.selectedEntity) {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'Revise a quién está dirigida su visita.'
      });

      return;
    }

    if (this.selectedEntity && this.selectedEntity.tp_TipoEntidad === 1 && !cd_Sucursal) {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'Seleccionar una Sucursal.'
      });

      return;
    }

    if (this.stateForm.valid && this.selectedEntity) {
      const visitData: VisitRegistrationDTO = {
        cd_registrovisita: 0,
        cd_usuario: this.userGroupDTO != null ? this.userGroupDTO[0].cd_usuario : 0,
        cd_entidad: this.selectedEntity.cd_Entidad,
        cd_Sucursal: cd_Sucursal ? parseFloat(cd_Sucursal) : 0,
        cd_tipovisita: parseInt(this.stateForm.value.selectionType || '0', 10),
        cd_gfx: null,
        ts_fechavisita: this.stateForm.value.dateField ? new Date(this.stateForm.value.dateField) : new Date(),
        tx_motivo: this.stateForm.value.reason ? this.stateForm.value.reason : '',
        nb_usuariocreacion: Constante.EMPTY,
        ts_creacion: new Date(),
        nb_usuariomodificacion: '',
        ts_modificacion: null,
        st_activo: true
      };

      this.drmService.save(visitData).subscribe(response => {
        Swal.fire({
          title: '¡Éxito!',
          text: 'Se registró correctamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar'
        });
        this.limpiarFomulario();
      }, () => {
      });

    } else {
      console.log('Formulario no válido');
    }
  }

  onSelectionChange(event: any) {
    this.limpiarFomulario();
  }

  onEntitySelected(entidad: EntityDTO) {
    this.selectedEntity = entidad;
    // this.branchsByEntity = this.branchs.filter(b => b.cd_Entidad === entidad.cd_Entidad)

    this.branchService.getBranch(entidad.cd_Entidad).subscribe(response => {
      this.branchsByEntity = response ?? [];
    });
  }

  limpiarFomulario() {
    this.stateForm.patchValue({
      entityType: '',
      reason: '',
      dateField: '',
      branch: ''
    });

    this.branchsByEntity = [];
    this.selectedEntity = null;
  }

}
