export class notificationsdto{
    cd_id: number; 
    cd_idNotificacion: number; 
    nb_Notificacion: string; 
    nb_Periodicidad: string; 
    nb_Correo: string; 
    nb_Dealer: string; 
    nb_Estatus: string; 
    userName: string;
    constructor(
        cd_id: number = 0,
        cd_idNotificacion: number = 0,
        nb_Notificacion: string = '',
        nb_Periodicidad: string = '',
        nb_Correo: string = '',
        nb_Dealer: string = '',
        nb_Estatus: string = '',
        userName: string = '',
    ) {
        this.cd_id = cd_id;
        this.cd_idNotificacion = cd_idNotificacion;
        this.nb_Notificacion = nb_Notificacion;
        this.nb_Periodicidad = nb_Periodicidad;
        this.nb_Correo = nb_Correo;
        this.nb_Dealer = nb_Dealer;
        this.nb_Estatus = nb_Estatus;
        this.userName = userName;
    }
}