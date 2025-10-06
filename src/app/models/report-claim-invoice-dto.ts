export class reportclaiminvoicedto {
  cd_ClaimInvoice: number;
  cd_DealerWeekData: number;
  IdPortal: number;
  Invoice: string;
  Acuse: string;
  File: string;
  subtotal: number;
  constructor(
    cd_ClaimInvoice: number = 0,
    cd_DealerWeekData: number = 0,
    IdPortal: number = 0,
    Invoice: string = '',
    Acuse: string = '',
    File: string = '',
    subtotal: number = 0
  ) {
    this.cd_ClaimInvoice = cd_ClaimInvoice;
    this.cd_DealerWeekData = cd_DealerWeekData;
    this.IdPortal = IdPortal;
    this.Invoice = Invoice;
    this.Acuse = Acuse;
    this.File = File;
    this.subtotal = subtotal;
  }
}
