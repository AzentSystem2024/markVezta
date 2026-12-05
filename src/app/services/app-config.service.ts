import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

export interface AppConfig {
  apiUrl?: string;
  productionUrl?: string;
  localUrl?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AppConfigService {
  private config: AppConfig = {};

  async loadConfig(): Promise<void> {
    try {
      const response = await fetch('assets/config.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to load assets/config.json: ${response.status} ${response.statusText}`);
      }
      this.config = (await response.json()) as AppConfig;
    } catch (error) {
      console.error('Error loading application configuration:', error);
      this.config = {};
    }
  }

  get apiUrl(): string {
    if (this.config.apiUrl) {
      return this.config.apiUrl;
    }
    return (environment.production ? this.config.productionUrl : this.config.localUrl) || '';
  }
}
