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
import { Noreconciledto } from "../models/Noreconciledto";
import { ReclamosnoCon } from "../models/ReclamosnoCon";
import { FacturasNoCon } from "../models/FacturasNoCon";
import { yearsPerPage } from "@angular/material/datepicker";


@Injectable({
  providedIn: 'root'
})

export class reconcile_claims{
    private url = environment.apiUrl;
        constructor(
            private http: HttpClient
        ){}

    getClaims(tipo: any): Observable<reconcile_claim_dto[]>{
        return this.http.get<reconcile_claim_dto[]>(`${this.url}${UrlConstante.GET_RECONCILECLAIMS}?Tipo=${tipo}`);
    }

    getReconcile(): Observable<reconciledto>{
        return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_RECONCILE}`);
    }

    getNoReconcile(DealerID: any, Year: any, WC: any, Week: any): Observable<ReclamosnoCon[]>{
        console.log(Year);
        return this.http.get<ReclamosnoCon[]>(`${this.url}${UrlConstante.GET_NO_RECONCILE}?DealerID=${DealerID}&Year=${Year}&WC=${WC}&Week=${Week}`);
    }

    getNoReconcileFac(DealerID: any, Year: any): Observable<FacturasNoCon[]>{
        return this.http.get<FacturasNoCon[]>(`${this.url}${UrlConstante.GET_NO_RECONCILE_FAC}?DealerID=${DealerID}&Year=${Year}`);
    }

    setApproveClaimManual(IDFac: any, IDRec: any): Observable<responseto>{
        return this.http.get<responseto>(`${this.url}${UrlConstante.SET_APPROVE_MANUAL_RECONCILE}?IDFact=${IDFac}&IDRec=${IDRec}`);
    }
    getReconcilefilt(dealerID: any, branchID: any, year: any, weekID: any, statusID: any, wcID: any): Observable<reconciledto>{
        return this.http.get<reconciledto>(`${this.url}${UrlConstante.GET_RECONCILEFILT}?DealerID=${dealerID}&BranchID=${branchID}&Year=${year}&SemanaID=${weekID}&EstatusID=${statusID}&WcID=${wcID}`);
    }

    setApproveClaim(ID: any, Invoice: any): Observable<responseto>{
        return this.http.get<responseto>(`${this.url}${UrlConstante.SET_APPROVE_RECONCILE}?ID=${ID}&Invoice=${Invoice}`);
        //const response = this.http.get<responseto[]>(`${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}`);
    }
    
    setApproveRec(ID: any): Observable<responseto>{
        return this.http.get<responseto>(`${this.url}${UrlConstante.SET_APPROVE_RECON}?ID=${ID}`);
        //const response = this.http.get<responseto[]>(`${this.url}${UrlConstante.SET_APPROVE_WARRANTY}?ID=${ID}&EstatusID=${statusID}`);
    }

    getMatchOneTOOne(): Observable<claiminvoicedto[]>{
        return this.http.get<claiminvoicedto[]>(`${this.url}${UrlConstante.GET_MATCH_ONE_TO_ONE}`);
    }

    setInvoiceToClaim(list: reportclaiminvoicedto[]): Observable<responseto> { 
        return this.http.post<responseto>(`${this.url}${UrlConstante.SET_REPORT_INVOICE_TO_CLAIM}`, list); 
    } 
}

export interface ApiResponse{
    success: boolean;
    message: string;
}