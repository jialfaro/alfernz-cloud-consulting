import { Component, input, output, signal, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

type Language = 'es' | 'en';

@Component({
  selector: 'app-admin-mfe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.component.html'
})
export class AdminMfeComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpClient);

  // Inputs & Outputs
  readonly language = input<Language>('es');
  readonly close = output<void>();

  // State signals
  protected readonly adminContacts = signal<any[]>([]);
  protected readonly adminSubscriptions = signal<any[]>([]);
  protected readonly loadingAdminData = signal<boolean>(false);
  protected readonly adminError = signal<string>('');

  // Simulated telemetry signals for futuristic dashboard
  protected readonly telemetryVisits = signal<number>(12845);
  protected readonly telemetryAiInteractions = signal<number>(4820);
  protected readonly telemetryAiSuccessRate = signal<number>(98.7);
  protected readonly telemetryCpu = signal<number>(24);
  protected readonly telemetryMemory = signal<number>(58);
  protected readonly telemetryUptime = signal<string>('99.985%');
  protected readonly telemetryCostSavings = signal<number>(4890);
  protected readonly telemetryNetworkLatency = signal<number>(45);

  private telemetryInterval: any;

  ngOnInit(): void {
    this.fetchAdminData();
    this.startTelemetrySimulation();
  }

  ngOnDestroy(): void {
    if (this.telemetryInterval) {
      clearInterval(this.telemetryInterval);
    }
  }

  private startTelemetrySimulation(): void {
    this.telemetryInterval = setInterval(() => {
      // Simulate slight fluctuations in metrics to make it feel alive
      this.telemetryCpu.update(val => Math.max(10, Math.min(95, val + Math.floor(Math.random() * 9) - 4)));
      this.telemetryMemory.update(val => Math.max(30, Math.min(90, val + Math.floor(Math.random() * 3) - 1)));
      this.telemetryNetworkLatency.update(val => Math.max(20, Math.min(150, val + Math.floor(Math.random() * 11) - 5)));
      
      // Gradually increase visits and AI interactions
      if (Math.random() > 0.7) {
        this.telemetryVisits.update(val => val + 1);
      }
      if (Math.random() > 0.8) {
        this.telemetryAiInteractions.update(val => val + 1);
      }
    }, 3000);
  }

  protected fetchAdminData(): void {
    this.loadingAdminData.set(true);
    this.adminError.set('');
    
    // Fetch contacts
    this.http.get<any[]>('/api/admin/contacts').subscribe({
      next: (contacts) => {
        this.adminContacts.set(contacts);
        this.loadingAdminData.set(false);
      },
      error: (err) => {
        console.error('Error fetching contacts:', err);
        this.adminError.set(
          this.language() === 'es'
            ? 'Error al cargar contactos de la base de datos local MongoDB.'
            : 'Error fetching contacts from the local MongoDB database.'
        );
        this.loadingAdminData.set(false);
      }
    });

    // Fetch subscriptions
    this.http.get<any[]>('/api/admin/subscriptions').subscribe({
      next: (subs) => {
        this.adminSubscriptions.set(subs);
      },
      error: (err) => {
        console.error('Error fetching subscriptions:', err);
        this.adminError.set(
          this.language() === 'es'
            ? 'Error al cargar suscriptores de la base de datos local MongoDB.'
            : 'Error fetching subscriptions from the local MongoDB database.'
        );
      }
    });
  }

  protected deleteContact(id: string): void {
    this.http.delete(`/api/admin/contacts/${id}`).subscribe({
      next: () => {
        this.adminContacts.update(contacts => contacts.filter(c => c._id !== id));
      },
      error: (err) => console.error('Error deleting contact:', err)
    });
  }

  protected deleteSubscription(id: string): void {
    this.http.delete(`/api/admin/subscriptions/${id}`).subscribe({
      next: () => {
        this.adminSubscriptions.update(subs => subs.filter(s => s._id !== id));
      },
      error: (err) => console.error('Error deleting subscription:', err)
    });
  }
}
