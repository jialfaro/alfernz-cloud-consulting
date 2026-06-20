import { Component, input, signal, inject, AfterViewChecked, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type Language = 'es' | 'en';

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  time: string;
}

@Component({
  selector: 'app-chat-mfe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatMfeComponent implements AfterViewChecked {
  private readonly http = inject(HttpClient);

  readonly language = input<Language>('es');

  protected readonly isOpen = signal<boolean>(false);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly isTyping = signal<boolean>(false);
  protected readonly hasInteracted = signal<boolean>(false);

  protected userInput = '';

  private shouldScrollToBottom = false;

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  protected toggleChat(): void {
    this.isOpen.update(val => !val);
    if (this.isOpen() && this.messages().length === 0) {
      // Send initial greeting after a small delay
      setTimeout(() => {
        const greeting: ChatMessage = {
          role: 'bot',
          text: this.language() === 'es'
            ? '¡Hola! 👋 Soy el asistente virtual de ALFERNZ. ¿En qué puedo ayudarte hoy? Puedo responder preguntas sobre AWS, Azure, Google Cloud, migración, FinOps y más.'
            : 'Hello! 👋 I\'m the ALFERNZ virtual assistant. How can I help you today? I can answer questions about AWS, Azure, Google Cloud, migration, FinOps, and more.',
          time: this.getCurrentTime()
        };
        this.messages.update(msgs => [...msgs, greeting]);
        this.shouldScrollToBottom = true;
      }, 500);
    }
  }

  protected sendMessage(): void {
    const text = this.userInput.trim();
    if (!text || this.isTyping()) return;

    this.hasInteracted.set(true);

    // Add user message
    const userMsg: ChatMessage = {
      role: 'user',
      text,
      time: this.getCurrentTime()
    };
    this.messages.update(msgs => [...msgs, userMsg]);
    this.userInput = '';
    this.shouldScrollToBottom = true;

    // Show typing indicator
    this.isTyping.set(true);

    // Call AI API
    this.http.post<{ response: string }>('/api/chat', {
      message: text,
      lang: this.language()
    }).subscribe({
      next: (res) => {
        this.isTyping.set(false);
        const botMsg: ChatMessage = {
          role: 'bot',
          text: res.response,
          time: this.getCurrentTime()
        };
        this.messages.update(msgs => [...msgs, botMsg]);
        this.shouldScrollToBottom = true;
      },
      error: () => {
        this.isTyping.set(false);
        const errorMsg: ChatMessage = {
          role: 'bot',
          text: this.language() === 'es'
            ? 'Lo siento, no pude conectarme al servicio de IA en este momento. Por favor intenta de nuevo o contáctanos directamente.'
            : 'Sorry, I couldn\'t connect to the AI service right now. Please try again or contact us directly.',
          time: this.getCurrentTime()
        };
        this.messages.update(msgs => [...msgs, errorMsg]);
        this.shouldScrollToBottom = true;
      }
    });
  }

  protected sendQuickMessage(text: string): void {
    this.userInput = text;
    this.sendMessage();
  }

  private getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString(this.language() === 'es' ? 'es-PE' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  private scrollToBottom(): void {
    try {
      const el = document.getElementById('chat-messages-area');
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    } catch (_) { /* noop */ }
  }
}
