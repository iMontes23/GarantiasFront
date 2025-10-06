import { Component, OnInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import PerfectScrollbar from 'perfect-scrollbar';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SecurityService } from '../../services/securiry.service';
import { MatIcon } from '@angular/material/icon';
import { MenuComponent } from '../../components/menu/menu.component';
import { Constante } from '../../utilerias/constantes/constante';
import { UserApplicationDTO } from '../../utilerias/model/user-application-dto';
import { RecentAppDTO } from '../../utilerias/model/last-access-dto';
import { LastAccessService } from '../../services/last-access.service';
import { Misc } from '../../utilerias/model/misc';
import { CurrentAccessService } from '../../services/current-access.service';
import { Utilerias } from '../../utilerias/utileria';
import { UrlConstante } from '../../utilerias/constantes/url-constante';
import { HighlightMenuItemService } from '../../services/highlight-menu-item.service';
import { MenuItemDTO } from '../../utilerias/model/menu-item-dto';

const misc: Misc = {
    navbar_menu_visible: 0,
    active_collapse: true,
    disabled_collapse_init: 0,
    sidebar_mini_active: false,
    hide_sidebar_active: false,
};

@Component({
    standalone: true,
    imports: [
        RouterOutlet,
        RouterModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatIcon,
        MenuComponent
    ],
    selector: 'app-sidebar-cmp',
    templateUrl: 'sidebar.component.html',
    styleUrls: ['sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
    public menuItems: UserApplicationDTO[] = [];
    ps: PerfectScrollbar | null = null;
    imgLogoNavistar: string;
    codeApp: string;
    cargando: boolean;

    @ViewChildren('menuElement') menuElements!: QueryList<ElementRef>;
    private highlightedElement: ElementRef | null = null;

    constructor(
        public dialog: MatDialog,
        private securityService: SecurityService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private lastAccessService: LastAccessService,
        private currentAccessService: CurrentAccessService,
        private utilerias: Utilerias,
        private highlightMenuItemService: HighlightMenuItemService
    ) {
        this.imgLogoNavistar = Constante.EMPTY;
        this.codeApp = Constante.EMPTY;
        this.cargando = true;
    }

    ngOnInit() {
        this.activatedRoute.paramMap.subscribe(params => {
            this.codeApp = params.get('name') ?? Constante.EMPTY;
            if (this.currentAccessService.menu.length > 0) {
                this.menuItems = this.currentAccessService.menu
                this.cargando = false;
            } else if (this.codeApp != Constante.EMPTY) {
                this.getApplicationUserByCodeApp();
            } else {
                this.getApplicationUser();
            }
        });

        // Subscribe to the observable to receive updates for highlight
        this.highlightMenuItemService.appCode$.subscribe(code => {
            this.highlightAndScroll(code);
        });
    }

    isMac(): boolean {
        let bool = false;
        if (navigator.platform.toUpperCase().indexOf('MAC') >= 0 || navigator.platform.toUpperCase().indexOf('IPAD') >= 0) {
            bool = true;
        }
        return bool;
    }

    private getApplicationUser() {
        this.securityService.getMenu("FeetOnTheStreet").subscribe(response => {
            this.menuItems = response;
            if (this.menuItems.length > 0) {
                this.menuItems[0].isOpen = true;
                this.menuItems[0].application = this.menuItems[0].application === 'DRM' ? 'Feet on the Street' : this.menuItems[0].application;
            }

            this.currentAccessService.menu = this.menuItems;
            this.cargando = false;
        });

        // this.menuItems = response.map(item => this.mapToUserApplicationDTO(item));
        // if (this.menuItems.length > 0)
        //      this.menuItems[0].isOpen = true;
        //  this.currentAccessService.menu = this.menuItems;
        //  this.cargando = false;
    }

    private getApplicationUserByCodeApp() {
        this.currentAccessService.codeApplication = this.codeApp;
        this.securityService.getMenu(this.codeApp).subscribe(response => {
            if (response && response.length > 0) {
                this.currentAccessService.nameApplication = response[0].application;
                document.title = this.utilerias.eliminarSimbolos(this.currentAccessService.nameApplication);

                // The type is changed to show its menu and options.
                response[0].type = Constante.MENU;
                response[0].isOpen = true;
                response[0].application === 'DRM' ? 'Feet on the Street' : this.menuItems[0].application;

                this.menuItems = response;
                this.currentAccessService.menu = response;
                this.cargando = false;
            }

            console.log(response)
        });
    }

    getAplicacion(menuitem: UserApplicationDTO) {
        const app = Object.assign({}, menuitem);
        app.menuItems = []
        return app;
    }

    toggleMenu(menuitem: UserApplicationDTO) {
        this.menuItems.forEach(item => {
            if (item !== menuitem) {
                item.isOpen = false;
            }
        });
        menuitem.isOpen = !menuitem.isOpen;
    }

    openDetailInNewTab(menu: UserApplicationDTO): void {
        if (menu.hasOptions) {
            // Has modules or options
            const baseHref = document.getElementsByTagName('base')[0].getAttribute('href') || '/';
            const url = this.router.serializeUrl(
                this.router.createUrlTree([`${baseHref}${UrlConstante.TAB_APLICATION}`, menu.appCode])
            );

            window.open(url, Constante.NEW_TAB);
        } else {
            //Applications that do not have Button Type Options open in a new tab
            window.open(menu.url, Constante.NEW_TAB);
        }
        this.lastAcess(menu.appCode)
    }


    minimizeSidebar() {
        const body = document.getElementsByTagName('body')[0];
        const labelMini = document.getElementsByClassName('label-menu');
        const bloqueMenu = document.getElementsByClassName('bloque');
        const labelsArray = Array.from(labelMini);
        const bloquesArray = Array.from(bloqueMenu);

        if (misc.sidebar_mini_active === true) {
            body.classList.remove('sidebar-mini');
            misc.sidebar_mini_active = false;

            for (const label of labelsArray) {
                label.classList.remove('mini');
            }

            for (const bloque of bloquesArray) {
                bloque.classList.remove('menu-hiden');
            }

        } else {
            setTimeout(function () {
                body.classList.add('sidebar-mini');
                for (const label of labelsArray) {
                    label.classList.add('mini');
                }

                for (const bloque of bloquesArray) {
                    bloque.classList.add('menu-hiden');
                }
                misc.sidebar_mini_active = true;
            }, 300);
        }

        // we simulate the window Resize so the charts will get updated in realtime.
        const simulateWindowResize = setInterval(function () {
            window.dispatchEvent(new Event('resize'));
        }, 180);

        // we stop the simulation of Window Resize after the animations are completed
        setTimeout(function () {
            clearInterval(simulateWindowResize);
        }, 1000);
    }

    hideSidebar() {
        const body = document.getElementsByTagName('body')[0];
        const sidebar = document.getElementsByClassName('sidebar')[0];

        if (misc.hide_sidebar_active === true) {
            setTimeout(function () {
                body.classList.remove('hide-sidebar');
                misc.hide_sidebar_active = false;
            }, 300);
            setTimeout(function () {
                sidebar.classList.remove('animation');
            }, 600);
            sidebar.classList.add('animation');

        } else {
            setTimeout(function () {
                body.classList.add('hide-sidebar');
                // $('.sidebar').addClass('animation');
                misc.hide_sidebar_active = true;
            }, 300);
        }

        // we simulate the window Resize so the charts will get updated in realtime.
        const simulateWindowResize = setInterval(function () {
            window.dispatchEvent(new Event('resize'));
        }, 180);

        // we stop the simulation of Window Resize after the animations are completed
        setTimeout(function () {
            clearInterval(simulateWindowResize);
        }, 1000);
    }


    private lastAcess(appCode: string) {
        const application = new RecentAppDTO(0, appCode);
        this.lastAccessService.save(application).subscribe({
            next: response => {
                if (response != null) {
                    this.lastAccessService.addApplication(response);
                }
            },
            error: () => {
                console.log("Not found");
            }
        });
    }

    highlightAndScroll(id: string | null) {

        if (!id) {
            return;
        }

        const application = this.menuItems.find(item => item.appCode === id);

        if (application) {
            this._highlightApp(id, application);
            return;
        }

        this._highlightOption();
    }

    private _highlightApp(id: string, application: UserApplicationDTO) {
        if (application.type === 'BOTON') {
            this.openDetailInNewTab(application);
            return;
        }

        if (application.type === 'MENU') {
            this.toggleMenu(application);
        }

        if (this.highlightedElement) {
            this.highlightedElement.nativeElement.classList.remove('highlighted');
        }

        const element = this.menuElements.find(item => item.nativeElement.id === id);

        if (!element) {
            return;
        }

        this.highlightedElement = element;
        this.highlightedElement.nativeElement.classList.add('highlighted');

        element.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    private _highlightOption() {

    }

    private mapToUserApplicationDTO(data: any): UserApplicationDTO {
        return new UserApplicationDTO(
            data.appCode,
            data.type,
            data.urlTarget,
            data.url,
            data.application,
            data.color,
            data.icon,
            data.image,
            data.presentationType,
            data.initials,
            data.menuItems ? data.menuItems.map((menuItem: any) => this.mapToMenuItemDTO(menuItem)) : []
        );
    }

    // Método para mapear el JSON a una instancia de MenuItemDTO
    private mapToMenuItemDTO(data: any): MenuItemDTO {
        return new MenuItemDTO(
            data.appCode,
            data.type,
            data.name,
            data.url,
            data.urlTarget,
            data.items ? data.items.map((item: any) => this.mapToMenuItemDTO(item)) : []
        );
    }

}

export const response = [
    {
        "appCode": "DRM",
        "type": "MENU",
        "urlTarget": "",
        "url": "",
        "application": "Dealer Route Management",
        "server": "",
        "hasOptions": true,
        "cdTAM": null,
        "color": "",
        "icon": "",
        "image": "",
        "presentationType": "",
        "initials": "DM",
        "applicationOptions": null,
        "menuItems": [
            {
                "appCode": "Registro",
                "name": "Registro",
                "url": "",
                "urlTarget": "",
                "items": [
                    {
                        "appCode": "Registro",
                        "name": "Registro",
                        "url": "",
                        "urlTarget": "Registro",
                        "items": []
                    }
                ]
            },
            {
                "appCode": "Dashboard",
                "name": "Dashboard",
                "url": "",
                "urlTarget": "",
                "items": [
                    {
                        "appCode": "Dashboard",
                        "name": "Dashboard",
                        "url": "https://app.powerbi.com/reportEmbed?reportId=805e3c76-3310-477a-9066-1be2ebcd5d56&autoAuth=true&ctid=b5a920d6-7d3c-44fe-baad-4ffed6b8774d",
                        "urlTarget": "Dashboard",
                        "items": null
                    },
                    {
                        "appCode": "Cumplimiento",
                        "name": "Cumplimiento",
                        "url": "https://app.powerbi.com/reportEmbed?reportId=f6a2666b-e49e-4d8b-82e3-f6603f4fe0cc&autoAuth=true&ctid=b5a920d6-7d3c-44fe-baad-4ffed6b8774d",
                        "urlTarget": "Cumplimiento",
                        "items": null
                    }
                ]
            }
        ]
    }
]
