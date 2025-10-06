export class resumeclaimdto{
    wc: string;
    subtotal: number;
    iva: number;
    total: number;
    moneda: string;
    constructor(
        wc : string = '',
        subtotal: number = 0,
        iva: number = 0,
        total: number = 0,
        moneda: string = ''
    ) {
        this.wc = wc;
        this.subtotal =  subtotal;
        this.iva = iva;
        this.total = total;
        this.moneda = moneda;
    }
}