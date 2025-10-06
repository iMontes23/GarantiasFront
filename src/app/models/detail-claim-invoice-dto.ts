export class detailclaiminvoicedto {
    id: number; 
    country: string; 
    processDate: string; // o Date si lo vas a parsear 
    year: number; 
    weekYear: number; 
    weekMonthYear: string; 
    claim: string; 
    vin: string; 
    gfx: string; 
    dealer: string; 
    cd_Branch: number; 
    branch: string; 
    description: string; 
    wc: string; 
    account: string; 
    iva: number; 
    total: number; 
    status: string; 
    // active: boolean; 
  constructor(
    id: number = 0,
    country: string = '',
    processDate: string = '',
    year: number = 0,
    weekYear: number = 0,
    weekMonthYear: string = '',
    claim :string = '',
    vin : string = '',
    gfx: string = '',
    dealer: string = '',
    cd_Branch: number = 0,
    branch: string = '',
    description: string = '',
    wc: string = '',
    account: string = '',
    iva: number = 0,
    total: number = 0,
    status: string = ''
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
    this.cd_Branch = cd_Branch;
    this.branch = branch;
    this.description = description;
    this.wc = wc;
    this.account = account;
    this.iva = iva;
    this.total = total;
    this.status = status;
  }
}
