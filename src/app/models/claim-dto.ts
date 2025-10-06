export class claimdto{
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
    status: string;
    idPortal: number;
    factura: string;
    acuse: string;
    file: string;
    reason: string;
    descriptionReason: string;
    diasTranscurridos: number;
    color: string;
    esProcesable: number;
    cd_Status: number;
    isModified: boolean;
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
        status: string = '',
        idPortal : number = 0,
        factura: string = '',
        acuse: string = '',
        file: string = '',
        reason: string = '',
        descriptionReason: string = '',
        diasTranscurridos: number = 0,
        color: string = '',
        esProcesable: number = 0,
        cd_Status: number = 0,
        isModified: boolean = false,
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
        this.status = status;
        this.idPortal = idPortal;
        this.factura = factura;
        this.acuse = acuse;
        this.file = file;
        this.reason = reason;
        this.descriptionReason = descriptionReason;
        this.diasTranscurridos = diasTranscurridos;
        this.color = color;
        this.esProcesable = esProcesable;
        this.cd_Status = cd_Status;
        this.isModified = isModified;
    }
}