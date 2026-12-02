import { Injectable, isDevMode } from '@angular/core';
import { CONTACT, WHATSAPP_MESSAGES, WhatsappMessageKey } from '../data/site-content';

/**
 * Único lugar que monta links de WhatsApp.
 * Com número: https://wa.me/<número>?text=<mensagem>
 * Sem número: https://wa.me/?text=<mensagem> (o WhatsApp pede para escolher o contato).
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private warned = false;

  get hasNumber(): boolean {
    return this.number.length > 0;
  }

  private get number(): string {
    return CONTACT.whatsapp.replace(/\D/g, '');
  }

  link(key: WhatsappMessageKey = 'default'): string {
    return this.linkWithText(WHATSAPP_MESSAGES[key]);
  }

  linkWithText(text: string): string {
    const encoded = encodeURIComponent(text);
    if (!this.hasNumber) {
      if (isDevMode() && !this.warned && typeof console !== 'undefined') {
        this.warned = true;
        console.warn(
          '[WhatsappService] CONTACT.whatsapp está vazio em site-content.ts — os links abrem o WhatsApp sem destinatário.',
        );
      }
      return `https://wa.me/?text=${encoded}`;
    }
    return `https://wa.me/${this.number}?text=${encoded}`;
  }
}
