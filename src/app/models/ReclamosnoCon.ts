export class ReclamosnoCon{
    id: number;
    claims: string;
    country: string;
    year: number;
    week: number;
    weekMonthYear: string;
    gfx: string;
    dealer: string;
    cd_branch: number;
    branch: string;
    wc :string;
    subtotal: number;
    iva: number;
    total: number;
    estatus: string;
    cd_warranty_code: number;
    cd_Status: number;
    vin: string;
    descripcion: string;
    constructor(
        id: number = 0,
        claims: string = '',
        country: string = '',
        year : number = 0,
        week: number = 0,
        weekMonthYear: string = '',
        gfx: string = '',
        dealer: string = '',
        cd_branch: number = 0,
        branch: string = '',
        wc: string = '',
        subtotal: number = 0,
        iva: number = 0,
        total : number = 0,
        estatus : string = '',
        cd_warranty_code: number = 0,
        cd_Status: number = 0,
        vin: string = '',
        descripcion: string = '',
    ) {
        this.id = id;
        this.claims = claims;
        this.country = country;
        this.year = year;
        this.week = week;
        this.weekMonthYear = weekMonthYear;
        this.gfx = gfx;
        this.dealer = dealer;
        this.cd_branch = cd_branch;
        this.branch = branch;
        this.wc = wc;
        this.subtotal = subtotal;
        this.iva = iva;
        this.total = total;
        this.estatus = estatus;
        this.cd_warranty_code = cd_warranty_code;
        this.cd_Status = cd_Status;
        this.vin = vin;
        this.descripcion = descripcion;
    }
}