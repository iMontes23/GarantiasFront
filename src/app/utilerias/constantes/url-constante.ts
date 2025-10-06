export const UrlConstante = {

    GET_USER_INTER: 'security/GetUserInformationIntranet',
    GET_USER: 'security/GetUserInformation',
    GET_USER_APPS: 'security/GetUserMenu',

    // FAVORITES
    GET_FAVORITE_APPS: 'favorites/GetUserFavorites',
    SAVE_FAVORITE_APPS: 'favorites/AddNewFavorite',
    DELETE_FAVORITE_APPS: 'favorites/DeleteFavorite',

    // RECENTS
    GET_RECENT_APPS: 'recentApps/GetUserRecentApps',
    SAVE_RECENT_APPS: 'recentApps/AddNewUserRecentApp',

    // HELP
    GET_HELPS: 'help/GetAllHelpTopics',

    // DRM
    GET_PARAM: 'DealerRelationshipManagement/GetParam',
    GET_VISIT: 'DealerRelationshipManagement/GetAllVisit',
    SAVE_VISIT: 'DealerRelationshipManagement/SaveVisit',
    DELETE_VISIT: 'DealerRelationshipManagement/DeleteEntity',
    GET_ENTITY: 'DealerRelationshipManagement/GetAllEntity',
    GET_ENTITY_TYPE: 'DealerRelationshipManagement/GetAllEntityType',
    GET_USER_GROUP: 'DealerRelationshipManagement/GetUserGroup',

    // BANCH
    GET_BRANCH_LIST: 'DealerRelationshipManagement/GetBranchListByEntidad',

    GET_SELECT_OPTIONS: 'Warranty/GetOptionsSelect',
    GET_DEALERS: 'Catalog/GetDealers',
    GET_DEALERS_UNRECONCILED_CLAIMS: 'Catalog/GetDealersUnReconciledClaims',
    GET_BRANCH: 'Catalog/GetBranch',
    GET_MAIL: 'Catalog/GetMail',
    GET_YEARS: 'Catalog/GetYears',
    GET_WEEKS: 'Catalog/GetWeeks',
    GET_WEEKS_BY_YEAR: 'Catalog/GetWeeksByYear',
    GET_STATUS: 'Catalog/GetStatus',
    GET_NOTIFICATIONS: 'Catalog/GetNotifications',
    GET_NOTIFICATIONSSETTINGS: 'Warranty/GetNotificationsSettiengs',
    GET_NOTIFICATIONSBYID: 'Warranty/GetNotificacionesByID',
    GET_INSERTNOTIFICATIONS: 'Warranty/InsrtNotification',
    GET_ACTUALIZANOTIFICACION: 'Warranty/ActualizaNotificaciones',
    GET_UPDATENOTIFICATION: 'Warranty/UpdateNotification',
    GET_PERIODICITY: 'Catalog/GetPeriodicity',
    GET_STATUSWARRANTY: 'Catalog/GetStatusWarranty',
    GET_STATUSWARRANTYADMIN: 'Catalog/GetStatusWarrantyAdmin',
    GET_STATUS_OF_REPORTED_CLAIMS: 'Catalog/GetStatusOfReportedClaims',
    GET_STATUS_RECONCILE: 'Catalog/GetStatusReconcile',
    GET_STATUS_CERTIFY: 'Catalog/GetStatuscertify',
    GET_WCS: 'Catalog/GetWcs',
    GET_SUCURSALES: 'Catalog/GetSucursales',
    GET_CLAIMS: 'Warranty/GetClaims',
    SET_APPROVE_WARRANTY: 'Warranty/ApproveReject',
    SET_APPROVE_CLAIM_BY_ADMIN: 'Claims/ApproveClaimByAdmin',
    SET_CONVERT_USD_TO_MXN: 'Claims/ConvertUSDToMXN',
    SET_APPROVE_RECONCILE: 'Warranty/ApproveRejectReconcile',
    GET_MATCH_ONE_TO_ONE: 'Warranty/GetMatchOneToOne',
    SET_REPORT_INVOICE_TO_CLAIM: 'Warranty/ReportClaimInvoice',
    SET_REPORT_INVOICE_TO_CLAIM_ONE: 'Warranty/ReportClaimInvoiceOne',
    GET_FILE_PROCESS_LOG: "Warranty/validateFileName",
    GET_REPORT_INVOICES_TODAY: "Warranty/getClaimsInformadosHoy",
    GET_WARRANTY_CODES: "Warranty/GetWarrantyCode",
    GET_TRAFFIC_LIGHT: "Warranty/GetClaimTrafficLight",
    UPDATE_WARRANTY_CODE: "Warranty/UpdateWarrantyCode",
    GET_REASONS: 'Catalog/GetReason',
    GET_REASONS_APPROVAL: 'Catalog/GetReasonApproval',
    GET_RECONCILECLAIMS: 'Warranty/GetReconcileClaims',
    GET_RECONCILE: 'Warranty/GetReconcile',
    GET_NO_RECONCILE: 'Warranty/GetNoReconcileClaims',
    GET_NO_RECONCILE_FAC: 'Warranty/GetNoReconcileFac',
    SET_APPROVE_MANUAL_RECONCILE: 'Warranty/ApproveRejectManualReconcile',
    GET_RECONCILEFILT: 'Warranty/GetReconcilefilt',
    GET_CERTIFYCLAIMS: 'Warranty/GetCertifyClaims',

    SET_APPROVE_RECON: 'Warranty/ApproveReconcile',
    SET_APPROVE_CERTIFY: 'Warranty/ApproveCertifyAccount',

    GET_RECONCILE_APPROVED: 'Warranty/GetReconcileApproved',

    CREATE_LAYOUT: 'Warranty/createLayout',

    GET_WEEKDAYS: 'Utilities/WeekDays',

    //Claims
    GET_CLAIMS_TO_APPROVE: 'Claims/GetClaimsToApprove',
    GET_INFORMED_CLAIMS: 'Claims/GetInformedClaims',
    GET_CLAIMS_TO_REPORT: 'Claims/GetClaimsToReport',
    GET_CLAIMS_TO_CONVERT: 'Claims/GetClaimsToConvert',
    GET_CONVERTED_CLAIM: 'Claims/GetConvertedClaims',

    // URL ROUTES FRONTEND
    HOME: 'home',
    VIEW: 'view',
    SECURITY: 'security',
    NOT_SPECIFIED: 'notSpecified',
    NOT_FOUND: 'no-found',
    TAB_OPTION: '/:application/:modulo/:option',
    TAB_APLICATION: 'application/',
    TAB_STANDALONE_APLICATION: 'app/',


    REGISTRO: 'Registro',
    DASHBOARD: 'Dashboard',
    CUMPLIMIENTO: 'Cumplimiento',
    OBJETIVO: 'Objetivo',
    RECLAMOS: 'Reclamos',
    CONCILIAR: 'Conciliar',
    REPORTINVOICE: 'Informar Factura',
    CERTIFICAR: 'Certify',
    CONVERSION: 'Conversion',
    NOTIFICATIONS: 'Notificaciones'
};
