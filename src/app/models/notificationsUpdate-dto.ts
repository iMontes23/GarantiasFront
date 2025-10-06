export class notificationsUpdatedto{
    id: number; 
    notificacionID: number; 
    periodicidadID: number; 
    userID: string; 
    cd_Dealer: number; 
    constructor(
        id: number = 0,
        notificacionID: number = 0,
        periodicidadID: number = 0,
        userID: string = '',
        cd_Dealer: number = 0,
    ) {
        this.id = id;
        this.notificacionID = notificacionID;
        this.periodicidadID = periodicidadID;
        this.userID = userID;
        this.cd_Dealer = cd_Dealer;
    }
}