import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Portfolio } from './app/portfolio';

bootstrapApplication(Portfolio, { providers: [provideZonelessChangeDetection()] })
  .catch(error => console.error(error));
