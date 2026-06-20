import { Component, input, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type SubmissionState = 'idle' | 'loading' | 'success' | 'error';
type Language = 'es' | 'en';

@Component({
  selector: 'app-consulting-mfe',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './consulting.component.html'
})
export class ConsultingMfeComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly http = inject(HttpClient);

  // Input from Shell MFE
  readonly language = input<Language>('es');

  // Cloud Selector state
  protected readonly activeCloud = signal<'aws' | 'azure' | 'gcp'>('aws');

  protected contactState: SubmissionState = 'idle';
  protected newsletterState: SubmissionState = 'idle';
  protected contactMessage = '';
  protected newsletterMessage = '';

  protected readonly contactForm = this.fb.group({
    name: this.fb.control('', [Validators.required]),
    email: this.fb.control('', [Validators.required, Validators.email]),
    subject: this.fb.control('', [Validators.required]),
    message: this.fb.control('', [Validators.required, Validators.minLength(10)])
  });

  protected readonly newsletterForm = this.fb.group({
    email: this.fb.control('', [Validators.required, Validators.email])
  });

  protected readonly contactControls = this.contactForm.controls;
  protected readonly newsletterControls = this.newsletterForm.controls;

  protected setCloud(cloud: 'aws' | 'azure' | 'gcp'): void {
    this.activeCloud.set(cloud);
  }

  protected submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactState = 'loading';
    this.contactMessage = this.language() === 'es' ? 'Enviando mensaje...' : 'Sending message...';

    const values = this.contactForm.getRawValue();

    this.http.post('/api/contact', values, { responseType: 'text' }).subscribe({
      next: (response) => {
        if (response?.trim().toUpperCase() !== 'OK') {
          return this.setContactError(response || 'Sin respuesta del servidor.');
        }

        this.contactForm.reset();
        this.contactState = 'success';
        this.contactMessage = this.language() === 'es'
          ? 'Tu mensaje fue enviado correctamente y registrado en MongoDB.'
          : 'Your message was sent successfully and saved in MongoDB.';
      },
      error: (err) => this.setContactError(err)
    });
  }

  protected submitNewsletter(): void {
    if (this.newsletterForm.invalid) {
      this.newsletterForm.markAllAsTouched();
      return;
    }

    this.newsletterState = 'loading';
    this.newsletterMessage = this.language() === 'es' ? 'Enviando suscripción...' : 'Sending subscription...';

    const values = this.newsletterForm.getRawValue();

    this.http.post('/api/newsletter', values, { responseType: 'text' }).subscribe({
      next: (response) => {
        if (response?.trim().toUpperCase() !== 'OK') {
          return this.setNewsletterError(response || 'Sin respuesta del servidor.');
        }

        this.newsletterForm.reset();
        this.newsletterState = 'success';
        this.newsletterMessage = this.language() === 'es'
          ? 'Tu suscripción fue recibida y guardada en MongoDB. ¡Gracias!'
          : 'Your subscription was received and saved in MongoDB. Thank you!';
      },
      error: (err) => this.setNewsletterError(err)
    });
  }

  protected isContactControlInvalid(controlName: keyof typeof this.contactControls): boolean {
    const control = this.contactControls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected isNewsletterControlInvalid(): boolean {
    const control = this.newsletterControls.email;
    return control.invalid && (control.dirty || control.touched);
  }

  private setContactError(error: unknown): void {
    this.contactState = 'error';
    const fallback = this.language() === 'es'
      ? 'No pudimos enviar tu mensaje. Revisa la conexión con el microservicio de contactos.'
      : 'We could not send your message. Check connection to the contact microservice.';
    this.contactMessage = this.toMessage(error, fallback);
  }

  private setNewsletterError(error: unknown): void {
    this.newsletterState = 'error';
    const fallback = this.language() === 'es'
      ? 'No pudimos registrar tu suscripción. Revisa la conexión con el microservicio de boletines.'
      : 'We could not register your subscription. Check connection to the newsletter microservice.';
    this.newsletterMessage = this.toMessage(error, fallback);
  }

  private toMessage(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse) {
      if (typeof error.error === 'string' && error.error.trim().length > 0) {
        return error.error.trim();
      }
      if (error.message) {
        return error.message;
      }
      return `Error ${error.status}: ${error.statusText || fallback}`;
    }
    if (error instanceof Error && error.message) {
      return error.message;
    }
    if (typeof error === 'string' && error.trim().length > 0) {
      return error.trim();
    }
    return fallback;
  }
}
