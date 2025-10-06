import { FacturasNoCon } from "./FacturasNoCon";
import { ReclamosnoCon } from "./ReclamosnoCon";

export class Noreconciledto{
    [x: string]: any;
    facturasNoCon: FacturasNoCon[] =[];
    reclamosNoCon: ReclamosnoCon[] = [];
    constructor(init?: Partial<Noreconciledto>){
        Object.assign(this, init);
    }   
    
}