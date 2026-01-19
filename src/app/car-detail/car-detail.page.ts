import { Component, OnInit, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Car, CarService } from '../services/car.service';

@Component({
  selector: 'app-car-detail',
  templateUrl: './car-detail.page.html',
  styleUrls: ['./car-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class CarDetailPage implements OnInit {
  car: Car | undefined;
  isLoading = true;
  isFav = false;
  isScrolled = false;
  similarCars: Car[] = [];

  @ViewChild('heroSection', { static: false }) heroSection?: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private carService: CarService,
    private navCtrl: NavController,
    private router: Router
  ) {}

  ngOnInit() {
    const id = parseInt(this.route.snapshot.paramMap.get('id')!, 10);
    this.loadCar(id);
  }

  loadCar(id: number) {
    this.carService.getCarById(id).subscribe({
      next: (car) => {
        if (car) {
          this.car = car;
          this.isFav = this.carService.isFavorite(id);
          this.loadSimilarCars(car);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading car:', error);
        this.isLoading = false;
      }
    });
  }

  loadSimilarCars(currentCar: Car) {
    this.carService.getCars().subscribe(cars => {
      // Filter out current car and get cars from same make
      this.similarCars = cars
        .filter(car => car.id !== currentCar.id && car.make === currentCar.make)
        .slice(0, 4);
    });
  }

  handleScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.isScrolled = scrollTop > 100;
  }

  goBack() {
    this.navCtrl.back();
  }

  toggleFavorite() {
    if (!this.car) return;
    this.isFav = this.carService.toggleFavorite(this.car.id);
  }

  buyNow(): void {
    if (!this.car) return;
    // In a real app, navigate to checkout
    const message = `Buying ${this.car.make} ${this.car.model} for $${this.car.price.toLocaleString()}`;
    
    // Show confirmation modal/dialog
    if (confirm(`${message}\n\nProceed to checkout?`)) {
      // Navigate to checkout page
      console.log('Proceeding to checkout...');
      // this.router.navigate(['/checkout', this.car.id]);
    }
  }

  scheduleTestDrive(): void {
    if (!this.car) return;
    
    // In a real app, open a test drive scheduling modal
    const message = `Schedule a test drive for ${this.car.make} ${this.car.model}`;
    
    if (confirm(`${message}\n\nWould you like to schedule a test drive?`)) {
      // Open scheduling interface
      console.log('Opening test drive scheduler...');
    }
  }

  shareCar(): void {
    if (!this.car || !navigator.share) return;
    
    try {
      navigator.share({
        title: `${this.car.make} ${this.car.model}`,
        text: `Check out this ${this.car.year} ${this.car.make} ${this.car.model} for $${this.car.price.toLocaleString()}!`,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback: copy to clipboard
      this.copyToClipboard();
    }
  }

  copyToClipboard(): void {
    if (!this.car) return;
    
    const text = `${this.car.make} ${this.car.model} - $${this.car.price.toLocaleString()}\n${window.location.href}`;
    
    navigator.clipboard.writeText(text).then(() => {
      // Show success message
      alert('Link copied to clipboard!');
    });
  }

  openCar(id: number): void {
    this.router.navigate(['/car', id]);
  }

  viewSimilar(): void {
    if (!this.car) return;
    
    // Navigate to filtered list view
    this.router.navigate(['/tabs/home'], {
      queryParams: { 
        make: this.car.make,
        category: this.car.make
      }
    });
  }

  // Keyboard shortcuts
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    // Escape goes back
    if (event.key === 'Escape') {
      this.goBack();
    }
    
    // F toggles favorite
    if (event.key === 'f' || event.key === 'F') {
      this.toggleFavorite();
      event.preventDefault();
    }
    
    // B triggers buy now
    if (event.key === 'b' || event.key === 'B') {
      this.buyNow();
      event.preventDefault();
    }
    
    // T schedules test drive
    if (event.key === 't' || event.key === 'T') {
      this.scheduleTestDrive();
      event.preventDefault();
    }
  }
}