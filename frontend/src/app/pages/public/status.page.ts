import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

// Page technique : vérifie que le front joint l'API et que l'API joint MongoDB.
@Component({
  selector: 'app-status-page',
  template: `
    @switch (state()) {
      @case ('loading') { <p>Vérification…</p> }
      @case ('error') { <p>API injoignable (le back est-il démarré ?)</p> }
      @default {
        <p>API : <strong>{{ info()?.status }}</strong> · Base de données : <strong>{{ info()?.database }}</strong></p>
      }
    }
  `,
})
export class StatusPage {
  private readonly http = inject(HttpClient);
  protected readonly state = signal<'loading' | 'ok' | 'error'>('loading');
  protected readonly info = signal<{ status: string; database: string } | null>(null);

  constructor() {
    this.http.get<{ status: string; database: string }>(`${environment.apiUrl}/health`).subscribe({
      next: (data) => {
        this.info.set(data);
        this.state.set('ok');
      },
      error: () => this.state.set('error'),
    });
  }
}
