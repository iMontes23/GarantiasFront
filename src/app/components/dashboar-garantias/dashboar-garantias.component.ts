import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';


@Component({
  selector: 'app-dashboar-garantias',
  standalone: true,
  imports: [CommonModule,MatCardModule,MatTabsModule],
  templateUrl: './dashboar-garantias.component.html',
  styleUrl: './dashboar-garantias.component.css'
})
export class DashboarGarantiasComponent implements OnInit {
  sanitizedUrl: SafeResourceUrl | null;
  show: boolean = false;
  @ViewChild('myIframe') myIframe!: ElementRef;
  stateForm: FormGroup;

  constructor(
    private sanitizer: DomSanitizer,
    private fb: FormBuilder,
  ) {
    this.sanitizedUrl = null;
    this.stateForm = this.fb.group({});
  }

  ngOnInit() {
    this.ShowReport();
  }
  ShowReport() {
    let myUrl = 'https://app.powerbi.com/view?r=eyJrIjoiMmMwZmY4Y2YtNDQ1YS00OGQ3LWFjNzktY2Y5NmQyY2FkNzBlIiwidCI6ImNkMjU2Yjc5LTgyY2UtNDYxNy04OWI2LWM3N2M5ZGEyMzVhZSJ9';
    setTimeout(() => {
      this.show = true;
      this.sanitizedUrl = this.sanitizeUrl(myUrl);
    });
  }
  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      url);
  }
}
