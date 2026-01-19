import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  imageUrl: string;
  tagline?: string;
  rating: number;
  seats: number;
  topSpeedKmh: number;
  horsepower: number;
  description: string;
  features: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private readonly FAVORITES_KEY = 'carshop_favorites';

  private cars: Car[] = [
    {
      id: 1,
      make: 'BMW',
      model: 'X5',
      year: 2023,
      price: 65000,
      mileage: 12000,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      color: 'Black',
      imageUrl:
        'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Luxury SUV • xDrive',
      rating: 4.8,
      seats: 5,
      topSpeedKmh: 243,
      horsepower: 335,
      description: 'A refined luxury SUV with confident handling, premium cabin materials, and plenty of power for everyday driving.',
      features: ['Leather Seats', 'Sunroof', 'Navigation', 'Backup Camera', 'Bluetooth']
    },
    {
      id: 2,
      make: 'Mercedes-Benz',
      model: 'C-Class',
      year: 2022,
      price: 45000,
      mileage: 18000,
      fuelType: 'Hybrid',
      transmission: 'Automatic',
      color: 'White',
      imageUrl:
        'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Executive sedan • Hybrid',
      rating: 4.6,
      seats: 5,
      topSpeedKmh: 241,
      horsepower: 255,
      description: 'A polished compact luxury sedan with a smooth ride, modern tech, and a quiet, comfortable interior.',
      features: ['Premium Sound', 'Heated Seats', 'Cruise Control', 'Parking Sensors']
    },
    {
      id: 3,
      make: 'Audi',
      model: 'Q7',
      year: 2023,
      price: 58000,
      mileage: 8000,
      fuelType: 'Diesel',
      transmission: 'Automatic',
      color: 'Gray',
      imageUrl:
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
      tagline: '3-row SUV • Quattro',
      rating: 4.5,
      seats: 7,
      topSpeedKmh: 250,
      horsepower: 335,
      description: 'A spacious three-row SUV with a premium interior, confident traction, and thoughtful safety features.',
      features: ['360 Camera', 'Air Suspension', 'Virtual Cockpit', 'Wireless Charging']
    },
    {
      id: 4,
      make: 'Tesla',
      model: 'Model S',
      year: 2023,
      price: 85000,
      mileage: 5000,
      fuelType: 'Electric',
      transmission: 'Automatic',
      color: 'Red',
      imageUrl:
        'https://images.unsplash.com/photo-1614200179396-2bdb3f5c6b0f?auto=format&fit=crop&w=1200&q=80',
      tagline: 'EV performance • Long Range',
      rating: 4.7,
      seats: 5,
      topSpeedKmh: 250,
      horsepower: 670,
      description: 'A fast, long-range electric sedan with instant torque, minimalist interior design, and advanced driver assistance.',
      features: ['Autopilot', 'Panoramic Roof', 'Premium Audio', 'Supercharging']
    },
    {
      id: 5,
      make: 'Toyota',
      model: 'Camry',
      year: 2022,
      price: 28000,
      mileage: 25000,
      fuelType: 'Hybrid',
      transmission: 'CVT',
      color: 'Silver',
      imageUrl:
        'https://images.unsplash.com/photo-1603386329225-868f9b1ee6f7?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Reliable • Efficient hybrid',
      rating: 4.4,
      seats: 5,
      topSpeedKmh: 210,
      horsepower: 208,
      description: 'A dependable midsize sedan known for comfort and impressive fuel economy — a great daily driver.',
      features: ['Safety Sense', 'Apple CarPlay', 'Android Auto', 'Keyless Entry']
    },
    {
      id: 6,
      make: 'Ford',
      model: 'Mustang',
      year: 2023,
      price: 35000,
      mileage: 10000,
      fuelType: 'Gasoline',
      transmission: 'Manual',
      color: 'Blue',
      imageUrl:
        'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80',
      tagline: 'Iconic muscle • Manual',
      rating: 4.6,
      seats: 4,
      topSpeedKmh: 250,
      horsepower: 450,
      description: 'An iconic sports coupe with a thrilling driving feel, bold design, and the engagement of a manual gearbox.',
      features: ['Sport Seats', 'Performance Package', 'SYNC 4', 'Rear Spoiler']
    }
  ];

  getProfileAvatarUrl(): string {
    // Clean, consistent avatar for the UI header/profile
    return 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=256&q=80';
  }

  getCars(): Observable<Car[]> {
    return of(this.cars);
  }

  getCarById(id: number): Observable<Car | undefined> {
    const car = this.cars.find(c => c.id === id);
    return of(car);
  }

  searchCars(searchTerm: string): Observable<Car[]> {
    const filteredCars = this.cars.filter(car => 
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) || 
      car.model.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return of(filteredCars);
  }

  filterCars(filters: any): Observable<Car[]> {
    let filteredCars = [...this.cars];
    
    if (filters.minPrice) {
      filteredCars = filteredCars.filter(car => car.price >= filters.minPrice);
    }
    
    if (filters.maxPrice) {
      filteredCars = filteredCars.filter(car => car.price <= filters.maxPrice);
    }
    
    if (filters.year) {
      filteredCars = filteredCars.filter(car => car.year >= filters.year);
    }
    
    if (filters.fuelType && filters.fuelType !== 'Any') {
      filteredCars = filteredCars.filter(car => car.fuelType === filters.fuelType);
    }
    
    return of(filteredCars);
  }

  // ----- Favorites (simple localStorage implementation) -----
  isFavorite(id: number): boolean {
    return this.getFavorites().has(id);
  }

  toggleFavorite(id: number): boolean {
    const set = this.getFavorites();
    if (set.has(id)) set.delete(id);
    else set.add(id);
    this.saveFavorites(set);
    return set.has(id);
  }

  private getFavorites(): Set<number> {
    try {
      const raw = localStorage.getItem(this.FAVORITES_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return new Set();
      return new Set(arr.map(n => Number(n)).filter(n => Number.isFinite(n)));
    } catch {
      return new Set();
    }
  }

  private saveFavorites(set: Set<number>): void {
    try {
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // ignore
    }
  }
}