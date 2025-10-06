export class warrantycodedto{
    cd_Warranty_Code: number; 
    nb_Warranty_Code: string; 
    nb_Account: string; 
    st_Active: boolean; 
    constructor(
        cd_Warranty_Code: number = 0,
        nb_Warranty_Code: string = '',
        nb_Account: string = '',
        st_Active: boolean = false
    ) {
        this.cd_Warranty_Code = cd_Warranty_Code;
        this.nb_Warranty_Code = nb_Warranty_Code;
        this.nb_Account = nb_Account;
        this.st_Active = st_Active;
    }
}