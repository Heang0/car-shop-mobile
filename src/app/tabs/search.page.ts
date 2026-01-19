import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Car, CarService } from '../services/car.service';

@Component({
  selector: 'app-search',
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Search Cars</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="search-container">
        <ion-searchbar
          [(ngModel)]="searchTerm"
          (ionInput)="onSearch()"
          placeholder="Search cars..."
          class="custom-searchbar"
          debounce="500">
        </ion-searchbar>

        <div class="filters-section" *ngIf="searchTerm.length === 0">
          <h3>Quick Filters</h3>
          <div class="filter-buttons">
            <ion-button
              fill="outline"
              size="small"
              *ngFor="let filter of quickFilters"
              (click)="applyFilter(filter)"
              class="filter-btn">
              {{ filter }}
            </ion-button>
          </div>
        </div>

        <div class="recent-searches" *ngIf="recentSearches.length > 0 && searchTerm.length === 0">
          <h3>Recent Searches</h3>
          <ion-list>
            <ion-item
              *ngFor="let search of recentSearches"
              button
              detail="false"
              (click)="selectRecentSearch(search)">
              <ion-icon name="time" slot="start" color="medium"></ion-icon>
              <ion-label>{{ search }}</ion-label>
            </ion-item>
          </ion-list>
        </div>

        <div class="results-section" *ngIf="searchResults.length > 0">
          <h3>Search Results ({{ searchResults.length }})</h3>
          <ion-list class="results-list">
            <ion-item
              *ngFor="let car of searchResults; trackBy: trackByFn"
              button
              detail="false"
              (click)="goToCarDetail(car.id)">
              <ion-thumbnail slot="start">
                <img [src]="car.imageUrl" [alt]="car.make + ' ' + car.model" />
              </ion-thumbnail>
              <ion-label>
                <h2>{{ car.make }} {{ car.model }}</h2>
                <p>{{ car.year }} • {{ car.fuelType }} • {{ car.transmission }}</p>
                <h3>{{'$'}}{{car.price.toLocaleString()}}</h3>
              </ion-label>
            </ion-item>
          </ion-list>
        </div>

        <div class="no-results" *ngIf="searchTerm.length > 0 && searchResults.length === 0 && !isLoading">
          <ion-icon name="car-sport-outline"></ion-icon>
          <h3>No cars found</h3>
          <p>Try adjusting your search terms</p>
        </div>
      </div>
    </ion-content>
  `,
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class SearchPage implements OnInit {
  searchTerm = '';
  searchResults: Car[] = [];
  allCars: Car[] = [];
  isLoading = false;

  quickFilters = ['Electric', 'Luxury', 'SUV', 'Sports', 'Hybrid'];
  recentSearches: string[] = ['BMW', 'Tesla', 'Mercedes', 'Toyota'];

  constructor(
    private carService: CarService,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    this.carService.getCars().subscribe(cars => {
      this.allCars = cars;
    });
  }

  onSearch() {
    if (!this.searchTerm.trim()) {
      this.searchResults = [];
      return;
    }

    this.isLoading = true;

    // Simulate API delay
    setTimeout(() => {
      const term = this.searchTerm.toLowerCase();

      this.searchResults = this.allCars.filter(car =>
        car.make.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term) ||
        car.fuelType.toLowerCase().includes(term) ||
        car.description.toLowerCase().includes(term)
      );

      this.isLoading = false;
    }, 300);
  }

  applyFilter(filter: string) {
    this.searchTerm = filter;
    this.onSearch();
  }

  selectRecentSearch(search: string) {
    this.searchTerm = search;
    this.onSearch();
  }

  goToCarDetail(id: number) {
    this.navCtrl.navigateForward(`/car/${id}`);
  }

  trackByFn(index: number, item: Car) {
    return item.id;
  }
}