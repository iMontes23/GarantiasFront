export class claimconvertdto{
    id: number;
    country: string;
    processDate: string;
    year: number;
    month: number;
    weekMonth: number;
    weekMonthYear: string;
    claim: string;
    vin: string;
    gfx: string;
    dealer :string;
    cd_Branch: string;
    branch: string;
    description: string;
    wc: string;
    subtotal: number;
    iva: number;
    total: number;
    tipoCambio: number;
    subtotalUSD: number;
    status: string;
    color: string;
    esProcesable: number;
    cd_Status: number;
    fecha: string;
    constructor(
        id: number = 0,
        country: string = '',
        processDate: string = '',
        year : number = 0,
        month: number = 0,
        weekMonth: number = 0,
        weekMonthYear: string = '',
        claim: string = '',
        vin: string = '',
        gfx: string = '',
        dealer: string = '',
        cd_Branch: string = '',
        branch: string = '',
        description: string = '',
        wc : string = '',
        subtotal: number = 0,
        iva: number = 0,
        total: number = 0,
        tipoCambio: number = 0,
        subtotalUSD: number = 0,
        status: string = '',
        color: string = '',
        esProcesable: number = 0,
        cd_Status: number = 0,
        fecha: string = '',
    ) {
        this.id = id;
        this.country = country;
        this.processDate = processDate;
        this.year = year;
        this.month = month;
        this.weekMonth = weekMonth;
        this.weekMonthYear = weekMonthYear;
        this.claim = claim;
        this.vin = vin;
        this.gfx = gfx;
        this.dealer = dealer;
        this.cd_Branch = cd_Branch;
        this.branch = branch;
        this.description = description;
        this.wc = wc;
        this.subtotal =  subtotal;
        this.iva = iva;
        this.total = total;
        this.tipoCambio =  tipoCambio;
        this.subtotalUSD =  subtotalUSD;
        this.status = status;
        this.color = color;
        this.esProcesable = esProcesable;
        this.cd_Status = cd_Status;
        this.fecha = fecha;
    }
}