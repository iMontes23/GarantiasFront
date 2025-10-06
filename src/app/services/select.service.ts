import { Component, Injectable, OnInit } from "@angular/core";
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, ObservedValueOf } from "rxjs";
import { catchError } from 'rxjs/operators';
import { optionselectdto } from "../models/option-select-dto";
import { UrlConstante } from '../utilerias/constantes/url-constante';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class SelectService {

  private url = environment.apiUrl;
  constructor(
    private http: HttpClient
  ) { }

  getSelectOptions(selectType: string): Observable<optionselectdto[]> {
    let params = new HttpParams().set('typeSelect', 'dealers');

    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_SELECT_OPTIONS}`, { params }
    ).pipe(
      catchError(error => {
        throw error;
      })
    );
  }

  getDealers(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_DEALERS}`);
  }

   GetDealersUnReconciledClaims(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_DEALERS_UNRECONCILED_CLAIMS}`);
  }

  getBranch(dealerID: any): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_BRANCH}?DealerID=${dealerID}`);
  }
  getYears(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_YEARS}`);
  }

  getWeeks(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_WEEKS}`);
  }

  getWeeksByYear(anio: any): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_WEEKS_BY_YEAR}?year=${anio}`);
  }

  getStatus(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUS}`);
  }

  GetStatusWarranty(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUSWARRANTY}`);
  }

  GetStatusWarrantyAdmin(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUSWARRANTYADMIN}`);
  }

  getWcs(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_WCS}`);
  }

  getSucursales(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_SUCURSALES}`);
  }

  getReasons(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_REASONS}`);
  }

  GetStatusWRecon(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUS_RECONCILE}`);
  }
  GetStatusCertifyAccount(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUS_CERTIFY}`);
  }
  GetStatusOfReportedClaims(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_STATUS_OF_REPORTED_CLAIMS}`);
  }
  GetNotifications(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_NOTIFICATIONS}`);
  }
  GetPeriodicity(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_PERIODICITY}`);
  }
  getMail(dealerID: any): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_MAIL}?DealerID=${dealerID}`);
  }
  GetReasonApproval(): Observable<optionselectdto[]> {
    return this.http.get<optionselectdto[]>(`${this.url}${UrlConstante.GET_REASONS_APPROVAL}`);
  }

}