export class FacturasNoCon{
    id: number;
    serie: string;
    folio: string;
    empresa: number;
    proveedor: number;
    iva :number;
    subtotal :number;
    total :number;
    fecha: string;
    uuid: string;
    concepto: string;
    ordenCompra: string;
    fechaAlta: string;
    fechaPlanPago: string;
    dealer: string;
    year: number;
    fechaCreacion: string;
    estatus: string;
    cd_Status: number;
    constructor(
        id: number = 0,
        serie: string = '',
        folio: string = '',
        empresa : number = 0,
        proveedor: number = 0,
        iva: number = 0,
        subtotal: number = 0,
        total: number = 0,
        fecha: string = '',
        uuid : string = '',
        concepto : string = '',
        ordenCompra: string = '',
        fechaAlta: string = '',
        fechaPlanPago: string = '',
        dealer: string = '',
        year: number = 0,
        fechaCreacion: string = '',
        estatus: string = '',
        cd_Status: number = 0,
    ) {
        this.id = id;
        this.serie = serie;
        this.folio = folio;
        this.empresa = empresa;
        this.proveedor = proveedor;
        this.iva = iva;
        this.subtotal = subtotal;
        this.total = total;
        this.fecha = fecha;
        this.uuid = uuid;
        this.concepto = concepto;
        this.ordenCompra =  ordenCompra;
        this.fechaAlta = fechaAlta;
        this.fechaPlanPago = fechaPlanPago;
        this.dealer = dealer;
        this.year = year;
        this.fechaCreacion = fechaCreacion;
        this.estatus = estatus;
        this.cd_Status = cd_Status;
    }
}