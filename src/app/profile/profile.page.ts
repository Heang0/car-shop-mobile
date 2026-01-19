import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ProfilePage implements OnInit {
  userProfile = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    location: 'San Francisco, CA',
    stats: {
      listings: 24,
      followers: 128,
      following: 89
    },
    isOnline: true,
    isVerified: true
  };

  menuItems = [
    {
      icon: 'person-circle-outline',
      title: 'Edit Profile',
      subtitle: 'Update your profile information'
    },
    {
      icon: 'settings-outline',
      title: 'Settings',
      subtitle: 'Manage app preferences'
    },
    {
      icon: 'notifications-outline',
      title: 'Notifications',
      subtitle: 'Configure notification settings'
    },
    {
      icon: 'card-outline',
      title: 'Payment Methods',
      subtitle: 'Add or manage payment options'
    },
    {
      icon: 'star-outline',
      title: 'Rate Our App',
      subtitle: 'Share your feedback with us',
      isRate: true
    }
  ];

  constructor(
    private navCtrl: NavController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  navigateTo(item: any) {
    console.log('Navigate to:', item.title);
    // Add navigation logic based on menu item
    switch(item.title) {
      case 'Edit Profile':
        // Navigate to edit profile page
        break;
      case 'Settings':
        // Navigate to settings page
        break;
      case 'Notifications':
        // Navigate to notifications page
        break;
      case 'Payment Methods':
        // Navigate to payment methods page
        break;
      case 'Rate Our App':
        // Open app store rating
        break;
    }
  }

  logout() {
    // Handle logout logic
    console.log('Logging out...');
    // Clear any stored data
    localStorage.clear();

    // Navigate back to intro
    this.router.navigate(['/intro']);
  }

  toggleFavorite(carId: number) {
    // Toggle favorite status
    let favorites = JSON.parse(localStorage.getItem('carshop_favorites') || '[]');

    if (favorites.includes(carId)) {
      favorites = favorites.filter((id: number) => id !== carId);
    } else {
      favorites.push(carId);
    }

    localStorage.setItem('carshop_favorites', JSON.stringify(favorites));
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }
}