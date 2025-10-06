import { detailclaiminvoicedto } from "./detail-claim-invoice-dto";

export class claiminvoicedto{
    id: number; 
    claims: number; 
    country: string; 
    year: number; 
    gfx: string; 
    dealer: string; 
    cd_Branch: number; 
    branch: string; 
    wc: string; 
    account: string;
    subtotal: number; 
    iva: number; 
    total: number; 
    cd_Factura: number; 
    invoice: string; 
    serie: string; 
    estatus: string; 
    details: detailclaiminvoicedto[]; 

    constructor(
        id: number = 0,
        claims: number = 0,
        country : string = '',
        year : number = 0,
        gfx: string  = '',
        dealer : string = '',
        cd_Branch: number = 0,
        branch : string = '',
        wc: string = '',
        account : string = '',
        subtotal: number = 0,
        iva : number = 0,
        total : number = 0,
        cd_Factura: number = 0,
        invoice: string = '',
        serie: string = '',
        estatus: string = '',
        details: detailclaiminvoicedto[] = []
    ) {
        this.id = id;
        this.claims = claims;
        this.country = country;
        this.year = year;
        this.gfx = gfx;
        this.dealer = dealer;
        this.cd_Branch = cd_Branch;
        this.branch = branch;
        this.wc = wc;
        this.account = account;
        this.subtotal = subtotal;
        this.iva = iva;
        this.total = total;
        this.cd_Factura = cd_Factura;
        this.invoice = invoice;
        this.serie = serie;
        this.estatus = estatus;
        this.details = details;
    }
}