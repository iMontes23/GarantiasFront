import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { claimdto } from "../models/claim-dto";
import { reconcile_claim_dto } from "../models/reconcile_claim_dto";
import { UrlConstante } from "../utilerias/constantes/url-constante";
import { responseto } from "../models/response-dto";
import { claiminvoicedto } from "../models/claim-invoice-dto";
import { reportclaiminvoicedto } from "../models/report-claim-invoice-dto";
import { fileprocessdto } from "../models/file-process-dto";
import { warrantycodedto } from "../models/warranty-code-dto";
import { reconciledto } from '../models/reconciledto';


@Injectable({
    providedIn: 'root'
})

export class certify_claim_account_service {
    private url = environment.apiUrl;
    constructor(
        private http: HttpClient
    ) { }

    // getReconcilefilt(dealerID: any, branchID: any, year: any, weekID: any, statusID: any, wcID: any): Observable<reconciledto>{
    //     return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_RECONCILEFILT}?DealerID=${dealerID}&BranchID=${branchID}&Year=${year}&SemanaID=${weekID}&EstatusID=${statusID}&WcID=${wcID}`);
    // }

    getCertifyClaims(dealerID: any, branchID: any, year: any, weekID: any, statusID: any, wcID: any): Observable<reconciledto> {
        return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_CERTIFYCLAIMS}?DealerID=${dealerID}&BranchID=${branchID}&Year=${year}&SemanaID=${weekID}&EstatusID=${statusID}&WcID=${wcID}`);
    }
    setApproveRec(ID: any): Observable<responseto> {
        return this.http.get<responseto>(`${this.url}${UrlConstante.SET_APPROVE_CERTIFY}?ID=${ID}`);
        //const response = this.http.get<responseto[]>(`${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}`);
    }

    /*lo de aqui no va*/ 

    getClaims(tipo: any): Observable<reconcile_claim_dto[]> {
        return this.http.get<reconcile_claim_dto[]>(`${this.url}${UrlConstante.GET_RECONCILECLAIMS}?Tipo=${tipo}`);
    }

    getReconcile(): Observable<reconciledto> {
        return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_RECONCILE}`);
    }

    getReconcilefilt(dealerID: any, branchID: any, weekID: any, statusID: any, wcID: any): Observable<reconciledto> {
        return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_RECONCILEFILT}?DealerID=${dealerID}&BranchID=${branchID}&SemanaID=${weekID}&EstatusID=${statusID}&WcID=${wcID}`);
    }

    setApproveClaim(ID: any, Invoice: any): Observable<responseto> {
        return this.http.get<responseto>(`${this.url}${UrlConstante.SET_APPROVE_RECONCILE}?ID=${ID}&Invoice=${Invoice}`);
        //const response = this.http.get<responseto[]>(`${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}`);
    }

    

    getMatchOneTOOne(): Observable<claiminvoicedto[]> {
        return this.http.get<claiminvoicedto[]>(`${this.url}${UrlConstante.GET_MATCH_ONE_TO_ONE}`);
    }

    setInvoiceToClaim(list: reportclaiminvoicedto[]): Observable<responseto> {
        return this.http.post<responseto>(`${this.url}${UrlConstante.SET_REPORT_INVOICE_TO_CLAIM}`, list);
    }
}

export interface ApiResponse {
    success: boolean;
    message: string;
}