import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UrlConstante } from '../utilerias/constantes/url-constante';
import { notificationsdto } from '../models/notifications-dto';
import { responseto } from '../models/response-dto';
import { notificationsUpdatedto } from '../models/notificationsUpdate-dto';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private url = environment.apiUrl;
  constructor(private http: HttpClient) { }

  GetNotificationsSettings(
    cd_Notifications: any,
    cd_Periodicity: any,
    cd_Dealer: any
  ): Observable<notificationsdto[]> {
    return this.http.get<notificationsdto[]>(
      `${this.url}${UrlConstante.GET_NOTIFICATIONSSETTINGS}?cd_Notifications=${cd_Notifications}&cd_Periodicity=${cd_Periodicity}&cd_Dealer=${cd_Dealer}`
    );
  }

  InsertNotificationsSettings(NotificationID: any, Dealer: any, UserID: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.GET_INSERTNOTIFICATIONS}?NotificationID=${NotificationID}&Dealer=${Dealer}&UserID=${UserID}`
    );
  }

  UpdateNotificarion(id: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.GET_UPDATENOTIFICATION}?id=${id}`
    );
  }

ActualizaNotificaciones(NotificationSettingsID: any,NotificationID: any, Dealer: any): Observable<responseto> {
    return this.http.get<responseto>(
      `${this.url}${UrlConstante.GET_ACTUALIZANOTIFICACION}?NotificationSettingsID=${NotificationSettingsID}&NotificationID=${NotificationID}&Dealer=${Dealer}`
    );
  }

  GetNotificacionesByID(
    NotificationSettingsID: any
  ): Observable<notificationsUpdatedto[]> {
    return this.http.get<notificationsUpdatedto[]>(
      `${this.url}${UrlConstante.GET_NOTIFICATIONSBYID}?NotificationSettingsID=${NotificationSettingsID}`
    );
  }

}

export interface ApiResponse {
  success: boolean;
  message: string;
}
