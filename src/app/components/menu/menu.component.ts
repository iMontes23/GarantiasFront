import { Component, ElementRef, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { MenuItemDTO } from '../../utilerias/model/menu-item-dto';
import { RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { Constante } from '../../utilerias/constantes/constante';
import { LastAccessService } from '../../services/last-access.service';
import { RecentAppDTO } from '../../utilerias/model/last-access-dto';
import { CurrentAccessService } from '../../services/current-access.service';
import { UserApplicationDTO } from '../../utilerias/model/user-application-dto';
import { UrlConstante } from '../../utilerias/constantes/url-constante';
import { HighlightMenuItemService } from '../../services/highlight-menu-item.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIcon
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit {

  @Input() menuitems: MenuItemDTO[];
  @Input() modulo;
  @Input() application: UserApplicationDTO;
  @Input() appCode: string;

  navigation: string = UrlConstante.VIEW;
  vinItems: MenuItemDTO[];

  @ViewChildren('optionElement') optionElements!: QueryList<ElementRef>;
  private highlightedElement: ElementRef | null = null;

  constructor(
    private lastAccessService: LastAccessService,
    private currentAccessService: CurrentAccessService,
    private highlightMenuItemService: HighlightMenuItemService
  ) {
    this.menuitems = [];
    this.application = new UserApplicationDTO(null, null, null, null, null, null, null, null, null, null);
    this.modulo = Constante.EMPTY;
    this.vinItems = [];
    this.appCode = Constante.EMPTY;
  }

  ngOnInit() {
    this.menuitems.forEach(element => {
      if ((element.appCode === Constante.INPUT_VIN || element.appCode === Constante.INPUT_VINWR) && element.items && element.items.length > 0) {
        this.vinItems.push(element.items[0]);
      }
    });

    // Subscribe to the observable to receive updates for highlight
    this.highlightMenuItemService.optionCode$.subscribe(code => {
      this.highlightAndScroll(code);
    });
  }

  public addTab(menuitems: MenuItemDTO) {
    menuitems.modulo = this.modulo;
    this.currentAccessService.addOption(menuitems, this.application)
    this.lastAcessOption(menuitems.appCode);
  }

  public lastAcessOption(optionCode: string) {
    let lastAplication = new RecentAppDTO(0, this.application.appCode);
    if (this.currentAccessService.codeApplication !== Constante.EMPTY) {
      //Si es una opcion favorita se envia el appCode de la siguiente manera para guardar opcion favorita:
      // AppCode(de la aplicacion)|AppCode(de la opcion)
      lastAplication = new RecentAppDTO(0, this.currentAccessService.codeApplication + "|" + optionCode);
    }

    this.lastAccessService.save(lastAplication).subscribe({
      next: response => {
        if (response != null) {
          this.lastAccessService.addApplication(response);
        }
      },
      error: () => {
        console.log("aplicacion exist");
      }
    });
  }

  openBlank(item: MenuItemDTO): void {
    window.open(item.url, Constante.NEW_TAB);
  }


  highlightAndScroll(id: string | null) {

    if (!id) {
      return;
    }

    const application = this.menuitems.find(menuItem =>
      menuItem.items?.some(subItem => subItem.appCode === id)
    );

    if (!application) {
      return;
    }

    application.isOpen = true;

    if (application.items) {
      const option = application.items.find(item => item.appCode === id);
      if (!option) {
        return;
      }

      if (option.urlTarget === Constante._BLANK) {
        this.openBlank(option);
        return;
      } else {
        this.addTab(option);
      }

      if (this.highlightedElement) {
        this.highlightedElement.nativeElement.classList.remove('highlighted');
      }

      const element = this.optionElements.find(item => item.nativeElement.id === application.appCode);

      if (!element) {
        return;
      }

      this.highlightedElement = element;
      this.highlightedElement.nativeElement.classList.add('highlighted');

      element.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

    }

  }


}
