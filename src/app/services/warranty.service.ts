import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { claimdto } from '../models/claim-dto';
import { UrlConstante } from '../utilerias/constantes/url-constante';
import { responseto } from '../models/response-dto';
import { claiminvoicedto } from '../models/claim-invoice-dto';
import { reportclaiminvoicedto } from '../models/report-claim-invoice-dto';
import { fileprocessdto } from '../models/file-process-dto';
import { warrantycodedto } from '../models/warranty-code-dto';
import { claimTrafficLightdto } from '../models/claim-Traffic-Light-dto';
import { reconcile_claim_dto } from '../models/reconcile_claim_dto';
import { reconciledto } from '../models/reconciledto';

@Injectable({
  providedIn: 'root',
})
export class WarrantyService {
  private url = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getClaims(
    dealerID: any,
    branchID: any,
    weekID: any,
    statusID: any,
    wcID: any,
    Screen: any
  ): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_CLAIMS}?DealerID=${dealerID}&BranchID=${branchID}&SemanaID=${weekID}&EstatusID=${statusID}&WcID=${wcID}&Screen=${Screen}`
    );
  }

  setApproveClaim(
    ID: any,
    statusID: any,
    reasonID: any,
    coment: any
  ): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}&Motivo=${reasonID}&Descripcion=${coment}`
    );
    //const response = this.http.get<responseto[]>(`${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}`);
  }

  getMatchOneTOOne(): Observable<claiminvoicedto[]> {
    return this.http.get<claiminvoicedto[]>(
      `${this.url}${UrlConstante.GET_MATCH_ONE_TO_ONE}`
    );
  }

  setInvoiceToClaim(list: reportclaiminvoicedto[]): Observable<responseto> {
    return this.http.post<responseto>(
      `${this.url}${UrlConstante.SET_REPORT_INVOICE_TO_CLAIM}`,
      list
    );
  }

  setInvoiceToClaimOne(list: reportclaiminvoicedto[]): Observable<responseto> {
    return this.http.post<responseto>(
      `${this.url}${UrlConstante.SET_REPORT_INVOICE_TO_CLAIM_ONE}`,
      list
    );
  }

  getFileProcessLog(fileName: any): Observable<fileprocessdto> {
    return this.http.get<fileprocessdto>(
      `${this.url}${UrlConstante.GET_FILE_PROCESS_LOG}?fileName=${fileName}`
    );
  }

  getClaimsInformadasHoy(): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_REPORT_INVOICES_TODAY}`
    );
  }

  getWarrantyCode(): Observable<warrantycodedto[]> {
    return this.http.get<warrantycodedto[]>(
      `${this.url}${UrlConstante.GET_WARRANTY_CODES}`
    );
  }

  updateWarrantyCode(id: any, account: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.UPDATE_WARRANTY_CODE}?id=${id}&account=${account}`
    );
  }

  getClaimTrafficLight(): Observable<claimTrafficLightdto[]> {
    return this.http.get<claimTrafficLightdto[]>(
      `${this.url}${UrlConstante.GET_TRAFFIC_LIGHT}`
    );
  }

  getReconcile(): Observable<reconciledto> {
    return this.http.get<reconciledto>(
      `${this.url}${UrlConstante.GET_RECONCILE}`
    );
  }
  getReconcileApproved(): Observable<claiminvoicedto[]> {
    return this.http.get<claiminvoicedto[]>(
      `${this.url}${UrlConstante.GET_RECONCILE_APPROVED}`
    );
  }
  createLayout(): Observable<responseto>{
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.CREATE_LAYOUT}`
    );
  }

  getWeekDaysRange(id: any):Observable<responseto>{
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.GET_WEEKDAYS}?id=${id}`
    );
  }

  setApproveClaimByAdmin(ID: any, statusID: any,reasonID: any,comentario: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.SET_APPROVE_CLAIM_BY_ADMIN}?id=${ID}&estatusID=${statusID}&reasonID=${reasonID}&comentario=${comentario}`
    );
  }
}

export interface ApiResponse {
  success: boolean;
  message: string;
}
