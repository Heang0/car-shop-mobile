import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { StorageService } from '../services/storage.service';

type Slide = {
  title: string;
  subtitle: string;
  imageUrl: string;
};

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './intro.page.html',
  styleUrls: ['./intro.page.scss'],
})
export class IntroPage implements OnInit, OnDestroy {
  slides: Slide[] = [
    {
      title: 'Find Your Dream Car',
      subtitle: 'Discover the perfect vehicle that matches your style and needs from our curated collection.',
      imageUrl:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Smart Search & Filters',
      subtitle: 'Easily find exactly what you want with our advanced filtering and search capabilities.',
      imageUrl:
        'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Transparent Pricing',
      subtitle: 'No hidden fees. See the complete price breakdown and make informed decisions.',
      imageUrl:
        'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Premium Experience',
      subtitle: 'Enjoy a seamless car buying journey with our intuitive and modern interface.',
      imageUrl:
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80',
    },
  ];

  activeIndex = 0;
  private timer?: number;
  private isAnimating = false;

  constructor(private router: Router, private storageService: StorageService) {}

  ngOnInit(): void {
    this.startAutoSlide();

    // Keyboard navigation
    window.addEventListener('keydown', this.handleKeyboard.bind(this));

    // Touch/swipe support
    this.setupSwipe();
  }

  get activeSlide(): Slide {
    return this.slides[this.activeIndex];
  }

  startAutoSlide(): void {
    this.timer = window.setInterval(() => {
      if (!this.isAnimating) {
        this.nextSlide();
      }
    }, 5000);
  }

  nextSlide(): void {
    this.isAnimating = true;
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;

    setTimeout(() => {
      this.isAnimating = false;
    }, 800);
  }

  prevSlide(): void {
    this.isAnimating = true;
    this.activeIndex = this.activeIndex === 0 ? this.slides.length - 1 : this.activeIndex - 1;

    setTimeout(() => {
      this.isAnimating = false;
    }, 800);
  }

  goTo(index: number): void {
    if (this.isAnimating || index === this.activeIndex) return;

    this.isAnimating = true;
    this.activeIndex = index;

    // Reset timer when manually navigating
    if (this.timer) {
      clearInterval(this.timer);
      this.startAutoSlide();
    }

    setTimeout(() => {
      this.isAnimating = false;
    }, 800);
  }

  getStarted(): void {
    // Save that intro has been seen
    this.storageService.set('introSeen', 'true');

    // Navigate to main app
    this.router.navigateByUrl('/tabs/home', {
      state: { fromIntro: true }
    });
  }

  exploreDemo(): void {
    // In a real app, this would open a video modal or demo tour
    console.log('Opening demo...');

    // For now, simulate a demo by auto-sliding through slides
    if (this.timer) {
      clearInterval(this.timer);
    }

    let demoIndex = 0;
    const demoInterval = setInterval(() => {
      this.activeIndex = demoIndex;
      demoIndex++;

      if (demoIndex >= this.slides.length) {
        clearInterval(demoInterval);
        this.startAutoSlide();
      }
    }, 1000);
  }

  handleKeyboard(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowRight':
        this.nextSlide();
        event.preventDefault();
        break;
      case 'ArrowLeft':
        this.prevSlide();
        event.preventDefault();
        break;
      case ' ':
      case 'Enter':
        this.getStarted();
        event.preventDefault();
        break;
      case 'Escape':
        this.getStarted();
        event.preventDefault();
        break;
    }
  }

  setupSwipe(): void {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe(touchStartX, touchEndX);
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    // Cleanup on destroy
    this.ngOnDestroy = () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      if (this.timer) clearInterval(this.timer);
      window.removeEventListener('keydown', this.handleKeyboard.bind(this));
    };
  }

  handleSwipe(startX: number, endX: number): void {
    const minSwipeDistance = 50;
    const distance = startX - endX;

    if (Math.abs(distance) < minSwipeDistance) return;

    if (distance > 0) {
      // Swipe left - next slide
      this.nextSlide();
    } else {
      // Swipe right - previous slide
      this.prevSlide();
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
    window.removeEventListener('keydown', this.handleKeyboard.bind(this));
  }
}