import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [IonicModule, CommonModule],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom" class="modern-tab-bar">
        <ion-tab-button tab="home" class="tab-btn">
          <ion-icon name="home-outline" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Home</ion-label>
          <div class="tab-indicator"></div>
        </ion-tab-button>
        
        <ion-tab-button tab="favorites" class="tab-btn">
          <ion-icon name="heart-outline" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Favorites</ion-label>
          <div class="tab-indicator"></div>
        </ion-tab-button>
        
        <ion-tab-button tab="explore" class="tab-btn tab-btn--center">
          <div class="center-tab">
            <ion-icon name="search-outline" class="center-icon"></ion-icon>
          </div>
        </ion-tab-button>
        
        <ion-tab-button tab="compare" class="tab-btn">
          <ion-icon name="git-compare-outline" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Compare</ion-label>
          <div class="tab-indicator"></div>
        </ion-tab-button>
        
        <ion-tab-button tab="profile" class="tab-btn">
          <ion-icon name="person-outline" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Profile</ion-label>
          <div class="tab-indicator"></div>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
  styles: [`
    :host {
      display: block;
    }

    .modern-tab-bar {
      --background: rgba(255, 255, 255, 0.95);
      --border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: saturate(180%) blur(20px);
      border-radius: 28px;
      margin: 10px 20px calc(16px + env(safe-area-inset-bottom));
      padding: 8px 16px;
      height: 70px;
      box-shadow: 
        0 20px 60px rgba(0, 0, 0, 0.1),
        0 0 0 1px rgba(255, 255, 255, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.6);
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      
      &:hover {
        box-shadow: 
          0 24px 72px rgba(0, 0, 0, 0.14),
          0 0 0 1px rgba(255, 255, 255, 0.4),
          inset 0 1px 0 rgba(255, 255, 255, 0.8);
        transform: translateY(-2px);
      }
    }

    .tab-btn {
      --color: rgba(15, 23, 42, 0.6);
      --color-selected: #3b82f6;
      --ripple-color: rgba(59, 130, 246, 0.1);
      position: relative;
      height: 100%;
      min-width: 64px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: visible;
      
      &.tab-selected {
        .tab-label {
          color: var(--color-selected);
          font-weight: 700;
          transform: translateY(0);
          opacity: 1;
        }
        
        .tab-icon {
          color: var(--color-selected);
          transform: translateY(-6px) scale(1.1);
        }
        
        .tab-indicator {
          opacity: 1;
          transform: scaleX(1);
        }
      }
    }

    .tab-icon {
      font-size: 22px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      margin-bottom: 4px;
    }

    .tab-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: -0.1px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      transform: translateY(4px);
      opacity: 0.8;
    }

    .tab-indicator {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%) scaleX(0);
      width: 20px;
      height: 3px;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      border-radius: 3px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      opacity: 0;
    }

    .tab-btn--center {
      margin-top: -24px;
      
      .center-tab {
        width: 56px;
        height: 56px;
        border-radius: 20px;
        background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 
          0 8px 32px rgba(59, 130, 246, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        z-index: 1;
        
        &::before {
          content: '';
          position: absolute;
          inset: 1px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 19px;
          z-index: -1;
          opacity: 0.9;
        }
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 
            0 12px 40px rgba(59, 130, 246, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
      }
      
      .center-icon {
        font-size: 24px;
        color: white;
      }
      
      &.tab-selected {
        .center-tab {
          transform: translateY(-4px);
          box-shadow: 
            0 12px 40px rgba(59, 130, 246, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          
          &::after {
            content: '';
            position: absolute;
            inset: -2px;
            background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
            border-radius: 22px;
            opacity: 0.3;
            animation: pulseGlow 2s infinite;
          }
        }
      }
    }

    @keyframes pulseGlow {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.05); }
    }

    /* Badge notifications */
    .tab-btn::after {
      content: '';
      position: absolute;
      top: 8px;
      right: 8px;
      width: 6px;
      height: 6px;
      background: #ef4444;
      border-radius: 50%;
      border: 2px solid white;
      opacity: 0;
      transform: scale(0);
      transition: all 0.3s ease;
    }

    .tab-btn.has-notification::after {
      opacity: 1;
      transform: scale(1);
      animation: pulseBadge 2s infinite;
    }

    @keyframes pulseBadge {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .modern-tab-bar {
        margin: 10px 16px calc(16px + env(safe-area-inset-bottom));
        padding: 6px 12px;
        height: 64px;
      }
      
      .tab-btn--center {
        margin-top: -20px;
        
        .center-tab {
          width: 52px;
          height: 52px;
        }
      }
      
      .tab-icon {
        font-size: 20px;
      }
      
      .tab-label {
        font-size: 10px;
      }
    }

    @media (max-width: 480px) {
      .modern-tab-bar {
        margin: 8px 12px calc(12px + env(safe-area-inset-bottom));
        padding: 4px 8px;
        height: 60px;
        border-radius: 24px;
      }
      
      .tab-btn {
        min-width: 56px;
      }
      
      .tab-btn--center {
        margin-top: -16px;
        
        .center-tab {
          width: 48px;
          height: 48px;
          border-radius: 16px;
        }
        
        .center-icon {
          font-size: 20px;
        }
      }
      
      .tab-icon {
        font-size: 18px;
      }
      
      .tab-label {
        font-size: 9px;
      }
    }
  `]
})
export class TabsComponent {
  // You can add logic for notifications here
  hasNotifications = {
    home: false,
    favorites: true,
    compare: false,
    profile: true
  };
}