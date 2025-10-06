import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { claimdto } from "../models/claim-dto";
import { UrlConstante } from "../utilerias/constantes/url-constante";
import { responseto } from "../models/response-dto";
import { claimconvertdto } from "../models/claim-convert-dto";


@Injectable({
  providedIn: 'root'
})


export class ClaimsService {

  private url = environment.apiUrl;
  constructor(
    private http: HttpClient
  ) { }

  getClaimsToApprove(dealerID: any, branchID: any, estatusID: any, yearID: any, semanaID: any, wcIDs: any): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_CLAIMS_TO_APPROVE}?dealerID=${dealerID}&branchID=${branchID}&estatusID=${estatusID}&yearID=${yearID}&semanaID=${semanaID}&wcIDs=${wcIDs}`
    );
  }

  getInformedClaims(dealerID: any, branchID: any, estatusID: any, yearID: any, semanaID: any, wcIDs: any): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_INFORMED_CLAIMS}?dealerID=${dealerID}&branchID=${branchID}&estatusID=${estatusID}&yearID=${yearID}&semanaID=${semanaID}&wcIDs=${wcIDs}`
    );
  }

  getClaimsToReport(dealerID: any, branchID: any, estatusID: any, yearID: any, semanaID: any, wcIDs: any): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_CLAIMS_TO_REPORT}?dealerID=${dealerID}&branchID=${branchID}&estatusID=${estatusID}&yearID=${yearID}&semanaID=${semanaID}&wcIDs=${wcIDs}`
    );
  }

  getClaimsToConvert(dealerID: any, branchID: any, estatusID: any, yearID: any, semanaID: any): Observable<claimdto[]> {
    return this.http.get<claimdto[]>(
      `${this.url}${UrlConstante.GET_CLAIMS_TO_CONVERT}?dealerID=${dealerID}&branchID=${branchID}&estatusID=${estatusID}&yearID=${yearID}&semanaID=${semanaID}`
    );
  }

  ConvertUSDToMXN(ID: any, tipoCambio: any, fuente: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.SET_CONVERT_USD_TO_MXN}?id=${ID}&tipoCambio=${tipoCambio}&fuente=${fuente}`
    );
  }

  getConvertedClaim(dealerID: any, branchID: any, estatusID: any, yearID: any, semanaID: any): Observable<claimconvertdto[]> {
    return this.http.get<claimconvertdto[]>(
      `${this.url}${UrlConstante.GET_CONVERTED_CLAIM}?dealerID=${dealerID}&branchID=${branchID}&estatusID=${estatusID}&yearID=${yearID}&semanaID=${semanaID}`
    );
  }
}