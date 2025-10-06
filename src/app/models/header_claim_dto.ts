export class header_claim_dto{
    id: number;
    claims: number;
    country: string;
    year: number;
    gfx: string;
    dealer :string;
    branch: string;
    wc: string;
    account: string;
    subtotal: number;
    iva: number;
    total: number;
    cd_Factura: number;
    invoice: number;
    serie: string;
    estatus: string;
    cd_Warranty_Code: number;
    cd_Status: number;
    constructor(
        id: number = 0,
        claims: number = 0,
        country: string = '',
        year : number = 0,
        gfx: string = '',
        dealer: string = '',
        branch: string = '',
        wc : string = '',
        account : string = '',
        subtotal: number = 0,
        iva: number = 0,
        total: number = 0,
        cd_Factura: number = 0,
        invoice: number = 0,
        serie: string = '',
        estatus: string = '',
        cd_Warranty_Code: number = 0,
        cd_Status: number = 0
    ) {
        this.id = id;
        this.claims = claims;
        this.country = country;
        this.year = year;
        this.gfx = gfx;
        this.dealer = dealer;
        this.branch = branch;
        this.wc = wc;
        this.account = account;
        this.subtotal =  subtotal;
        this.iva = iva;
        this.total = total;
        this.cd_Factura = cd_Factura;
        this.invoice = invoice;
        this.serie = serie;
        this.estatus = estatus;
        this.cd_Warranty_Code = cd_Warranty_Code;
        this.cd_Status = cd_Status;
    }
}