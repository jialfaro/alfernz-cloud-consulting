import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ConsultingMfeComponent } from './microfrontends/consulting/consulting.component';
import { AdminMfeComponent } from './microfrontends/admin/admin.component';
import { ChatMfeComponent } from './microfrontends/chat/chat.component';

type Language = 'es' | 'en';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ConsultingMfeComponent, AdminMfeComponent, ChatMfeComponent],
  templateUrl: './app.html'
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly language = signal<Language>('es');
  protected readonly showAdminDashboard = signal<boolean>(false);

  constructor() {
    this.document.documentElement.lang = this.language();
  }

  protected setLanguage(lang: Language): void {
    if (this.language() === lang) {
      return;
    }
    this.language.set(lang);
    this.document.documentElement.lang = lang;
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('app:language-change', { detail: lang }));
    }
  }

  protected toggleAdminDashboard(): void {
    this.showAdminDashboard.update(val => !val);
  }
}
