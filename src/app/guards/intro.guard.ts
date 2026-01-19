import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { StorageService } from '../services/storage.service';

export const IntroGuard: CanMatchFn = (route, segments) => {
  const storageService = inject(StorageService);

  try {
    const introSeen = storageService.get('introSeen');
    return introSeen === 'true';
  } catch {
    return false;
  }
};

export const IntroRedirectGuard: CanMatchFn = (route, segments) => {
  const storageService = inject(StorageService);

  try {
    const introSeen = storageService.get('introSeen');
    // For development, always show intro unless explicitly skipped
    // In production, you might want to return introSeen !== 'true';
    return true; // Always show intro for now
  } catch {
    return true;
  }
};