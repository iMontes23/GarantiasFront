import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';
import { AuthGuard } from './security/auth-guard.service';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PaginaErrorComponent } from './shared/pagina-error/pagina-error.component';
import { UrlConstante } from './utilerias/constantes/url-constante';
import { VisitRegistrationComponent } from './components/visit-registration/visit-registration.component';
import { VisitDashboardComponent } from './components/visit-dashboard/visit-dashboard.component';
import { GoalsDashboardComponent } from './components/goals-dashboard/goals-dashboard.component';
import { TargetDashboardComponent } from './components/target-dashboard/target-dashboard.component';
import { WarrantyPaymentComponent } from './components/warranty-payment/warranty-payment.component';
import { ReconcileClaimsComponent } from './components/reconcile-claims/reconcile-claims.component';
import { ReportInvoiceComponent } from './components/report-invoice/report-invoice.component';
import { WarrantyCodeAdminComponent } from './components/warranty-code-admin/warranty-code-admin.component';
import { CertifyClaimAccountComponent } from './components/certify-claim-account/certify-claim-account.component';
import { NotificationsComponent } from './components/Notifications/notifications.component';
import { DashboarGarantiasComponent } from './components/dashboar-garantias/dashboar-garantias.component';
import { ConversionComponent } from './components/conversion/conversion.component';

export const routes: Routes = [

    {
        path: '', redirectTo: 'home', pathMatch: 'full',
    },
    {
        path: '', component: AdminLayoutComponent, children: [
            { path: UrlConstante.HOME, component: DashboardComponent,canActivate: [AuthGuard] },
            { path: "registration", component: VisitRegistrationComponent, canActivate: [AuthGuard]},
            { path: "dashboard", component: VisitDashboardComponent,canActivate: [AuthGuard] },
            { path: "cumplimiento", component: VisitDashboardComponent,canActivate: [AuthGuard] },
            { path: "objetivo", component: TargetDashboardComponent,canActivate: [AuthGuard] },
            { path: "Warranty", component: DashboarGarantiasComponent,canActivate: [AuthGuard] },

            { path: "reclamos", component: WarrantyPaymentComponent,canActivate: [AuthGuard] },
            { path: "conciliar", component: ReconcileClaimsComponent,canActivate: [AuthGuard] },
            { path: "Informar Factura", component: ReportInvoiceComponent,canActivate: [AuthGuard] },
            { path: "WarrantyCode", component: WarrantyCodeAdminComponent, canActivate: [AuthGuard] },
            { path: "certify", component: CertifyClaimAccountComponent, canActivate: [AuthGuard]},
            { path: "conversion", component: ConversionComponent, canActivate: [AuthGuard]},
            { path: "Notificaciones", component: NotificationsComponent, canActivate: [AuthGuard]},
            
            { path: UrlConstante.REGISTRO, component: VisitRegistrationComponent, canActivate: [AuthGuard]},
            { path: UrlConstante.DASHBOARD, component: VisitDashboardComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.CUMPLIMIENTO, component: GoalsDashboardComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.OBJETIVO, component: TargetDashboardComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.RECLAMOS, component: WarrantyPaymentComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.CONCILIAR, component: ReconcileClaimsComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.REPORTINVOICE, component: ReportInvoiceComponent,canActivate: [AuthGuard] },
            { path: UrlConstante.CERTIFICAR, component: CertifyClaimAccountComponent, canActivate: [AuthGuard]},
            { path: UrlConstante.CONVERSION, component: ConversionComponent, canActivate: [AuthGuard]},
            { path: UrlConstante.NOTIFICATIONS, component: NotificationsComponent, canActivate: [AuthGuard]},
            
        ]
    },
    {
        path: UrlConstante.TAB_APLICATION + ':name', component: AdminLayoutComponent, canActivate: [AuthGuard], children: [
            { path: '', component: DashboardComponent, canActivate: [AuthGuard] }
        ]
    },
    {
        path: UrlConstante.NOT_FOUND, component: PaginaErrorComponent, data: { code: '404' },
    },
    {
        path: '', component: AuthLayoutComponent, children: [
            { path: UrlConstante.SECURITY, component: PaginaErrorComponent, data: { code: "401" } },
            { path: UrlConstante.NOT_SPECIFIED, component: PaginaErrorComponent },
        ]
    },
    {
        path: '**', redirectTo: UrlConstante.NOT_FOUND
    },
];
