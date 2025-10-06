import { header_claim_dto } from "./header_claim_dto";
import { reconcile_claim_dto } from "./reconcile_claim_dto";

export class reconciledto{
    [x: string]: any;
    header: header_claim_dto[] =[];
    reconcileClaim: reconcile_claim_dto[] = [];
    constructor(init?: Partial<reconciledto>){
        // this.header = init?.header ?? [];
        // this.reconcileClaim = init?.reconcileClaim ?? [];
        Object.assign(this, init);
    }   
    
}