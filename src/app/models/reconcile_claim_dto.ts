export class reconcile_claim_dto{
    id: number;
    country: string;
    processDate: string;
    year: number;
    weekYear: number;
    weekMonthYear: string;
    claim: string;
    vin: string;
    gfx: string;
    dealer :string;
    branch: string;
    description: string;
    wc: string;
    account: string;
    iva: number;
    subtotal: number;
    total: number;
    status: string;
    active: number;
    st_possibleexport: string;
    st_Export: string;
    wcDescription: string;
    familyModel: string;
    nounDescription: string;
    serie: string;
    factura: number;
    cd_Status: number;
    constructor(
        id: number = 0,
        country: string = '',
        processDate: string = '',
        year : number = 0,
        weekYear: number = 0,
        weekMonthYear: string = '',
        claim: string = '',
        vin: string = '',
        gfx: string = '',
        dealer: string = '',
        branch: string = '',
        description: string = '',
        wc : string = '',
        account : string = '',
        iva: number = 0,
        subtotal: number = 0,
        total: number = 0,
        status: string = '',
        active: number = 0,
        st_possibleexport: string = '',
        st_Export: string = '',
        wcDescription: string = '',
        familyModel: string = '',
        nounDescription: string = '',
        serie: string = '',
        factura: number = 0,
        cd_Status: number = 0,
    ) {
        this.id = id;
        this.country = country;
        this.processDate = processDate;
        this.year = year;
        this.weekYear = weekYear;
        this.weekMonthYear = weekMonthYear;
        this.claim = claim;
        this.vin = vin;
        this.gfx = gfx;
        this.dealer = dealer;
        this.branch = branch;
        this.description = description;
        this.wc = wc;
        this.account = account;
        this.iva = iva;
        this.total = total;
        this.status = status;
        this.active = active;
        this.st_possibleexport = st_possibleexport;
        this.st_Export = st_Export;
        this.wcDescription = wcDescription;
        this.serie = serie;
        this.familyModel = familyModel;
        this.nounDescription = nounDescription;
        this.factura = factura;
        this.subtotal = subtotal;
        this.cd_Status = cd_Status;
    }
}