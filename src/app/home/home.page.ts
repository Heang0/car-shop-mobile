import { Component, OnInit, HostListener, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { Car, CarService } from '../services/car.service';

interface Category {
  name: string;
  displayName: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class HomePage implements OnInit {
  cars: Car[] = [];
  filteredCars: Car[] = [];
  featuredCars: Car[] = [];
  popularCars: Car[] = [];

  avatarUrl = this.carService.getProfileAvatarUrl();
  hasNotifications = true; // For demo purposes
  showFab = false;

  searchTerm = '';
  categories: string[] = [];
  selectedCategory = 'All';
  
  // Enhanced categories with icons
  categoriesWithIcons: Category[] = [
    { name: 'All', displayName: 'All', icon: 'apps-outline' },
    { name: 'BMW', displayName: 'BMW', icon: 'car-sport-outline' },
    { name: 'Mercedes-Benz', displayName: 'Mercedes', icon: 'car-outline' },
    { name: 'Audi', displayName: 'Audi', icon: 'speedometer-outline' },
    { name: 'Tesla', displayName: 'Tesla', icon: 'flash-outline' },
    { name: 'Toyota', displayName: 'Toyota', icon: 'shield-checkmark-outline' },
    { name: 'Ford', displayName: 'Ford', icon: 'bonfire-outline' }
  ];

  // Color mapping for cars
  private colorMap: { [key: string]: string } = {
    'Black': '#1f2937',
    'White': '#f3f4f6',
    'Gray': '#6b7280',
    'Red': '#ef4444',
    'Blue': '#3b82f6',
    'Silver': '#9ca3af'
  };

  // Favorites management
  private favorites = new Set<number>();
  activeFiltersCount = 0;

  @ViewChild('categoriesScroll', { static: false }) categoriesScroll?: ElementRef;

  constructor(private carService: CarService, private router: Router) {}

  ngOnInit() {
    this.loadCars();
    this.loadFavorites();
  }

  loadCars() {
    this.carService.getCars().subscribe(data => {
      this.cars = data.map(car => ({
        ...car,
        color: this.getCarColor(car.color)
      }));
      
      this.categories = Array.from(new Set(data.map(c => c.make)));
      
      // Featured cars - first 3 cars
      this.featuredCars = this.cars.slice(0, 3);
      
      // Popular cars - with highest rating
      this.popularCars = [...this.cars]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
      
      this.applyFilters();
    });
  }

  loadFavorites() {
    // Load favorites from localStorage or service
    try {
      const favoritesData = localStorage.getItem('carshop_favorites');
      if (favoritesData) {
        const favoriteIds = JSON.parse(favoritesData);
        this.favorites = new Set(favoriteIds);
      }
    } catch (e) {
      console.error('Error loading favorites:', e);
    }
  }

  getCarColor(colorName: string): string {
    return this.colorMap[colorName] || '#3b82f6';
  }

  handleScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.showFab = scrollTop > 300;
  }

  scrollToTop() {
    const content = document.querySelector('ion-content');
    if (content) {
      content.scrollToTop(500);
    }
  }

  openFilters() {
    // In a real app, open a modal with filters
    this.activeFiltersCount = 2; // Demo value
    console.log('Open filter modal');
  }

  toggleFavorite(carId: number, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    
    if (this.favorites.has(carId)) {
      this.favorites.delete(carId);
    } else {
      this.favorites.add(carId);
    }
    
    // Save to localStorage
    try {
      localStorage.setItem('carshop_favorites', JSON.stringify(Array.from(this.favorites)));
    } catch (e) {
      console.error('Error saving favorites:', e);
    }
  }

  isFavorite(carId: number): boolean {
    return this.favorites.has(carId);
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
    
    // Scroll categories if needed
    setTimeout(() => {
      this.scrollToCategory(category);
    }, 100);
  }

  scrollToCategory(category: string) {
    if (!this.categoriesScroll) return;
    
    const index = this.categoriesWithIcons.findIndex(c => c.name === category);
    if (index > 2) { // Only scroll if not in first few items
      const element = this.categoriesScroll.nativeElement;
      const chipWidth = 116; // Approximate chip width + gap
      element.scrollLeft = (index - 2) * chipWidth;
    }
  }

  get visibleCars(): Car[] {
    return this.filteredCars.slice(0, 8); // Show only 8 recommended cars
  }

  openDetail(id: number): void {
    this.router.navigate(['/car', id]);
  }

  showAll(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.activeFiltersCount = 0;
    this.applyFilters();
  }

  applyFilters(): void {
    const q = this.searchTerm.trim().toLowerCase();

    this.filteredCars = this.cars
      .filter(c => (this.selectedCategory === 'All' ? true : c.make === this.selectedCategory))
      .filter(c => {
        if (!q) return true;
        return (
          `${c.make} ${c.model}`.toLowerCase().includes(q) ||
          (c.tagline ?? '').toLowerCase().includes(q) ||
          c.fuelType.toLowerCase().includes(q) ||
          c.transmission.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        // Sort by rating if no search term
        if (!q) return b.rating - a.rating;
        return 0;
      });
  }

  trackById(index: number, item: Car): number {
    return item.id;
  }

  // Keyboard shortcuts
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    // Escape clears filters
    if (event.key === 'Escape' && (this.searchTerm || this.selectedCategory !== 'All')) {
      this.clearFilters();
      event.preventDefault();
    }
    
    // Ctrl/Cmd + F focuses search
    if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
      const searchbar = document.querySelector('ion-searchbar');
      if (searchbar) {
        searchbar.querySelector('input')?.focus();
        event.preventDefault();
      }
    }
  }
}