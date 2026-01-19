import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { Car, CarService } from '../services/car.service';

type SortOption = 'recent' | 'price-low' | 'price-high';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class FavoritesPage implements OnInit {
  favoriteCars: Car[] = [];
  compareCars: number[] = [];
  sortBy: SortOption = 'recent';
  showSortOptions = false;
  allCars: Car[] = [];

  constructor(
    private carService: CarService,
    private navCtrl: NavController,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadFavorites();
    this.loadAllCars();
  }

  loadAllCars() {
    this.carService.getCars().subscribe(cars => {
      this.allCars = cars;
    });
  }

  loadFavorites() {
    // Load favorite IDs from localStorage
    const favoriteIds = this.getFavoriteIds();
    
    this.carService.getCars().subscribe(cars => {
      // Filter cars that are in favorites
      this.favoriteCars = cars.filter(car => favoriteIds.has(car.id));
      this.sortFavorites();
    });
  }

  getFavoriteIds(): Set<number> {
    try {
      const favoritesData = localStorage.getItem('carshop_favorites');
      if (favoritesData) {
        const favoriteIds = JSON.parse(favoritesData);
        return new Set(favoriteIds);
      }
    } catch (e) {
      console.error('Error loading favorites:', e);
    }
    return new Set();
  }

  getCarById(id: number): Car | undefined {
    return this.allCars.find(car => car.id === id);
  }

  getTotalValue(): number {
    return this.favoriteCars.reduce((total, car) => total + car.price, 0);
  }

  goBack() {
    this.navCtrl.back();
  }

  sortFavorites() {
    this.showSortOptions = !this.showSortOptions;
  }

  setSort(option: SortOption) {
    this.sortBy = option;
    this.showSortOptions = false;
    
    switch (option) {
      case 'recent':
        // Most recent first (assuming higher IDs are more recent)
        this.favoriteCars.sort((a, b) => b.id - a.id);
        break;
      case 'price-low':
        this.favoriteCars.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.favoriteCars.sort((a, b) => b.price - a.price);
        break;
    }
  }

  removeFromFavorites(carId: number, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    
    // Remove from favorites in service
    this.carService.toggleFavorite(carId);
    
    // Remove from local list
    this.favoriteCars = this.favoriteCars.filter(car => car.id !== carId);
    
    // Remove from compare if present
    this.removeFromCompare(carId);
    
    // Show feedback
    this.showToast('Car removed from favorites');
  }

  clearAll() {
    if (confirm('Are you sure you want to remove all favorites?')) {
      // Clear all favorites
      try {
        localStorage.removeItem('carshop_favorites');
        this.favoriteCars = [];
        this.compareCars = [];
        this.showToast('All favorites cleared');
      } catch (e) {
        console.error('Error clearing favorites:', e);
      }
    }
  }

  compareCar(carId: number) {
    if (this.compareCars.includes(carId)) {
      // Already in compare, remove it
      this.removeFromCompare(carId);
      this.showToast('Car removed from comparison');
    } else {
      // Add to compare (max 3 cars)
      if (this.compareCars.length >= 3) {
        alert('You can compare up to 3 cars at a time. Please remove one to add another.');
        return;
      }
      this.compareCars.push(carId);
      this.showToast('Car added to comparison');
    }
  }

  removeFromCompare(carId: number) {
    this.compareCars = this.compareCars.filter(id => id !== carId);
  }

  startComparison() {
    if (this.compareCars.length < 2) {
      alert('Please select at least 2 cars to compare');
      return;
    }
    
    // Navigate to comparison page or open modal
    console.log('Comparing cars:', this.compareCars);
    // this.router.navigate(['/compare'], { state: { carIds: this.compareCars } });
    
    // For now, show alert with comparison
    const carNames = this.compareCars
      .map(id => this.getCarById(id))
      .filter(Boolean)
      .map(car => `${car?.make} ${car?.model}`)
      .join(' vs ');
    
    alert(`Comparing: ${carNames}\n\nThis feature is under development.`);
  }

  openDetail(carId: number) {
    this.router.navigate(['/car', carId]);
  }

  shareFavorites() {
    if (this.favoriteCars.length === 0) {
      alert('No favorites to share');
      return;
    }
    
    if (navigator.share) {
      const carList = this.favoriteCars
        .map(car => `• ${car.make} ${car.model} - $${car.price.toLocaleString()}`)
        .join('\n');
      
      navigator.share({
        title: 'My Favorite Cars',
        text: `Check out my favorite cars:\n\n${carList}`,
        url: window.location.origin,
      });
    } else {
      // Fallback: copy to clipboard
      this.copyFavoritesToClipboard();
    }
  }

  copyFavoritesToClipboard() {
    const carList = this.favoriteCars
      .map(car => `• ${car.make} ${car.model} - $${car.price.toLocaleString()}`)
      .join('\n');
    
    const text = `My Favorite Cars:\n\n${carList}\n\nShared from CarShop App`;
    
    navigator.clipboard.writeText(text).then(() => {
      this.showToast('Favorites copied to clipboard!');
    });
  }

  exportFavorites() {
    if (this.favoriteCars.length === 0) {
      alert('No favorites to export');
      return;
    }
    
    const data = {
      exportedAt: new Date().toISOString(),
      count: this.favoriteCars.length,
      totalValue: this.getTotalValue(),
      cars: this.favoriteCars.map(car => ({
        make: car.make,
        model: car.model,
        year: car.year,
        price: car.price,
        fuelType: car.fuelType,
        transmission: car.transmission,
        imageUrl: car.imageUrl
      }))
    };
    
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `cars-favorites-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    this.showToast('Favorites exported successfully');
  }

  showToast(message: string) {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.95);
      color: white;
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 600;
      z-index: 10000;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideDown 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  }
}