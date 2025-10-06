import { AfterViewChecked, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CurrentAccessService } from '../../services/current-access.service';
import { UrlConstante } from '../../utilerias/constantes/url-constante';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-target-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './target-dashboard.component.html',
  styleUrl: './target-dashboard.component.css'
})
export class TargetDashboardComponent implements OnInit, AfterViewChecked {

  sanitizedUrl: SafeResourceUrl | null;
  show: boolean = false;
  @ViewChild('myIframe') myIframe!: ElementRef;

  constructor(
    private currentAccessService: CurrentAccessService,
    private sanitizer: DomSanitizer,
  ) {
    this.sanitizedUrl = null;
  }

  ngOnInit() {
    let myUrl= 'https://app.powerbi.com/view?r=eyJrIjoiNzFlNTIzNzMtMTQ0Zi00OTE4LTk2MmUtMWYxZGNlZTg3NzgwIiwidCI6ImNkMjU2Yjc5LTgyY2UtNDYxNy04OWI2LWM3N2M5ZGEyMzVhZSJ9';
          setTimeout(() => {
            this.show = true;
            this.sanitizedUrl = this.sanitizeUrl(myUrl);
          });
  }

  ngAfterViewChecked() {
    if (!this.show && this.currentAccessService.menu && this.currentAccessService.menu.length > 0) {
      this.currentAccessService.menu[0].menuItems.forEach(modulo => {
        const grafica = modulo?.items?.find(m => m.appCode == UrlConstante.OBJETIVO);
        console.log(grafica);
        if (grafica && grafica.url) {
          let myUrl= 'https://app.powerbi.com/view?r=eyJrIjoiNzFlNTIzNzMtMTQ0Zi00OTE4LTk2MmUtMWYxZGNlZTg3NzgwIiwidCI6ImNkMjU2Yjc5LTgyY2UtNDYxNy04OWI2LWM3N2M5ZGEyMzVhZSJ9';
          setTimeout(() => {
            this.show = true;
            this.sanitizedUrl = this.sanitizeUrl(myUrl);
          });
        }
      });
    }
  }

  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      url);
  }
}
