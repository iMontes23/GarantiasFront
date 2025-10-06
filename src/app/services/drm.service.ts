import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { catchError } from 'rxjs/operators';
import { UrlConstante } from '../utilerias/constantes/url-constante';
import { VisitRegistrationDTO } from '../models/visit-registration-dto';
import { EntityTypeDTO } from '../models/entity-type-dto';
import { EntityDTO } from '../models/entity-dto';
import { UserGroupDTO } from '../models/user-group-dto';
import { ParamDTO } from '../models/param-dto';

@Injectable({
  providedIn: 'root'
})
export class DrmService {

  private url = environment.apiUrl;

  constructor(
    public http: HttpClient,
  ) { }


  getAllVisit(): Observable<VisitRegistrationDTO[]> {
    return this.http.get<VisitRegistrationDTO[]>(`${this.url}${UrlConstante.GET_VISIT}`).pipe(
      catchError(error => {
        throw error;
      })
    );
  }

  save(visit: VisitRegistrationDTO): Observable<VisitRegistrationDTO> {
    return this.http.post<VisitRegistrationDTO>(`${this.url}${UrlConstante.SAVE_VISIT}`, visit).pipe(
      catchError(error => {
        throw error;
      })
    );
  }

  delete(visit: VisitRegistrationDTO): Observable<VisitRegistrationDTO> {
    return this.http.post<VisitRegistrationDTO>(`${this.url}${UrlConstante.DELETE_VISIT}`, visit);
  }


  getAllEntities(): Observable<EntityDTO[]> {
    return this.http.get<EntityDTO[]>(`${this.url}${UrlConstante.GET_ENTITY}`).pipe(
      catchError(error => {
        throw error;
      })
    );
  }

  getAllEntityTypes(): Observable<EntityTypeDTO[]> {
    return this.http.get<EntityTypeDTO[]>(`${this.url}${UrlConstante.GET_ENTITY_TYPE}`).pipe(
      catchError(error => {
        throw error;
      })
    );
  }


  getGroup(): Observable<UserGroupDTO[]> {
    return this.http.get<UserGroupDTO[]>(`${this.url}${UrlConstante.GET_USER_GROUP}`).pipe(
      catchError(error => {
        throw error;
      })
    );
  }

  getParam(descripcion:string): Observable<ParamDTO> {
    const paramentros =  {
      params: { descripcion }
    }

    return this.http.get<ParamDTO>(`${this.url}${UrlConstante.GET_PARAM}`,paramentros
    ).pipe(
      catchError(error => {
        throw error;
      })
    );
  }
}
