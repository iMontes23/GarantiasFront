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
import * as XLSX from 'xlsx';
import { MatTableDataSource } from '@angular/material/table';
import { saveAs } from 'file-saver';



@Injectable({
  providedIn: 'root',
})
export class ExportService {
  private url = environment.apiUrl;
  constructor(private http: HttpClient) { }

  listMatDataSource = new MatTableDataSource<claimdto>([]);
  reconcile_claim = new MatTableDataSource<reconcile_claim_dto>([]);
  transformedData: any;

  exportToExcel(listNew: any, report: any): void {  

    let columns: number = 0;
    let nameFile: string = '';
    let nameSheet: string = '';

    if (report === 'Pagos') {
      this.listMatDataSource = listNew;
      this.transformedData = this.listMatDataSource.data.map((row: claimdto) => {
        var result: { [key: string]: string | number | boolean } = {}; // Definimos el tipo de resultado como un objeto con claves de tipo string
        COLUMN_DEFINITIONS.forEach((col) => {
          result[col.displayName] = row[col.key as keyof claimdto];
        });
        return result;
      });
      columns = 13; // numero de columnas aplicar autowith
      nameFile = 'Reclamos';
      nameSheet = 'Reclamos Aceptados';
    }
    else if (report === 'CuentaCertf') {
      this.reconcile_claim = listNew;
      this.transformedData = this.reconcile_claim.data.map((row: reconcile_claim_dto) => {
        var result: { [key: string]: string | number } = {}; // Definimos el tipo de resultado como un objeto con claves de tipo string
        COLUMN_DEFINITIONS_CERTIF.forEach((col) => {
          result[col.displayName] = row[col.key as keyof reconcile_claim_dto];
        });
        return result;
      });
      columns = 19;
      nameFile = 'Reporte_Cuenta_Certificada';
      nameSheet = 'Reporte';
    }

    var worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.transformedData);

    var colWidths = this.calculateColumnWidths(this.transformedData, columns, report);

    worksheet['!cols'] = colWidths.map((width) => ({ wch: width + 2 }));

    var workbook: XLSX.WorkBook = {
      Sheets: { [nameSheet] : worksheet },
      SheetNames: [nameSheet],
    };

    var excelbuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });

    const dataBlob: Blob = new Blob([excelbuffer], {
      type: 'application/octet-stream',
    });

    saveAs(dataBlob, this.nombrarExcel(nameFile));
  }


  calculateColumnWidths(data: any[], cols: number, report: any): number[] {
    const colWidths = COLUMN_DEFINITIONS.map(() => 0);
     if (report === 'Pagos') {
      data.forEach((row) => {
        COLUMN_DEFINITIONS.forEach((col, index) => {
          const cellValue = row[col.displayName]
            ? row[col.displayName].toString()
            : '';

          const cellLength = cellValue.length;
          if (index < cols) {
            colWidths[index] = Math.max(colWidths[index], cellLength);
          } else {
            colWidths[index] = Math.max(colWidths[index], 9);
          }
        });
      });
    } else if(report ==='CuentaCertf'){
      data.forEach((row) => {
        COLUMN_DEFINITIONS_CERTIF.forEach((col, index) => {
          const cellValue = row[col.displayName]
            ? row[col.displayName].toString()
            : '';

          const cellLength = cellValue.length;
          if (index < cols) {
            colWidths[index] = Math.max(colWidths[index], cellLength);
          } else {
            colWidths[index] = Math.max(colWidths[index], 19);
          }
        });
      });
    }
    return colWidths;
  }

  nombrarExcel(nameFile: string) {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}${(now.getMonth() + 1)
      .toString()
      .padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}`;
    const formattedTime = `${now.getHours().toString().padStart(2, '0')}${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}`;
    const fileName = `${nameFile}_${formattedDate}_${formattedTime}.xlsx`;
    return fileName;
  }
}

export const COLUMN_DEFINITIONS = [
  { key: 'id', displayName: 'Id' },
  { key: 'weekMonthYear', displayName: 'Semana' },
  { key: 'gfx', displayName: 'GFX' },
  { key: 'dealer', displayName: 'Distribuidor' },
  { key: 'branch', displayName: 'Sucursal' },
  { key: 'claim', displayName: 'Reclamo' },
  { key: 'description', displayName: 'Descripcion' },
  { key: 'vin', displayName: 'VIN' },
  { key: 'wc', displayName: 'WC' },
  { key: 'subtotal', displayName: 'Subtotal' },
  { key: 'iva', displayName: 'IVA' },
  { key: 'total', displayName: 'Total' },
  { key: 'status', displayName: 'Estatus' },
  { key: 'IdAplicacion', displayName: 'Id Portal' },
  { key: 'NoFactura', displayName: 'Factura' },
  { key: 'Acuse', displayName: 'Acuse' },
];
export const COLUMN_DEFINITIONS_CERTIF = [
  { key: 'id', displayName: 'Id' },
  { key: 'vin', displayName: 'VIN' },
  { key: 'claim', displayName: 'Reclamo' },
  //{ key: 'serie', displayName: 'Section' },
  { key: 'wcDescription', displayName: 'Warranty Code desc' },
  { key: 'subtotal', displayName: 'Net Spend' },
  { key: 'gfx', displayName: 'GFX' },
  { key: 'dealer', displayName: 'Distribuidor' },
  { key: 'subtotal', displayName: 'Subtotal' },
  { key: 'iva', displayName: 'IVA' },
  { key: 'total', displayName: 'Total' },
  { key: 'familyModel', displayName: 'Vehicle Family Model' },
  { key: 'nounDescription', displayName: 'Noum' },
  { key: 'wc', displayName: 'WC' },
  { key: 'st_possibleexport', displayName: 'POSIBLE EXPORTACION' },
  { key: 'weekMonthYear', displayName: 'Semana' },
  { key: 'account', displayName: 'Cuenta' },
  { key: 'factura', displayName: 'Factura' },
  { key: 'processDate', displayName: 'Fecha' },
  { key: 'status', displayName: 'Estatus' }
];