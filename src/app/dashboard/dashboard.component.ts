import { CommonModule } from '@angular/common';
import { Component, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { FavoriteApplicationDTO } from '../utilerias/model/favorite-application-dto';
import { CurrentAccessService } from '../services/current-access.service';

@Component({
	selector: 'app-dashboard',
	templateUrl: './dashboard.component.html',
	styleUrl: './dashboard.component.scss',
	imports: [CommonModule, RouterOutlet, FormsModule],
	standalone: true
})
export class DashboardComponent implements OnChanges {

	applications: FavoriteApplicationDTO;
	titulo: string;

	constructor(
		private currentAccessService:CurrentAccessService
	) {
		this.applications = new FavoriteApplicationDTO(0, null);
		this.titulo = "Pago de garantías";
	}

	ngOnChanges(changes: SimpleChanges) {
		if(this.currentAccessService.menu.length > 0){
			this.titulo = this.currentAccessService.menu[0].application
		}
	}

	updateFavorite(applications: FavoriteApplicationDTO) {
		this.applications = applications
	}

}
