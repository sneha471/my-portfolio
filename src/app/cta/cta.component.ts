import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  template: `
    <section id="contact" class="bg-[#0a0e1d] relative overflow-hidden">
      <div class="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[120px]"></div>

      <div class="section-shell py-16 md:py-20 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <!-- Left: Get In Touch + Socials -->
          <div appScrollReveal animationClass="reveal-left" class="lg:col-span-5 space-y-6">
            <div>
              <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Get In Touch
              </h2>
              <p class="text-slate-300 text-sm md:text-base leading-relaxed mt-3 max-w-md">
                Have a web developer role, freelance project, or collaboration in mind? Feel free to get in touch — I'd love to hear from you.
              </p>
            </div>

            <div class="text-sm text-slate-400 break-words">
              Direct Email:
              <a [href]="'mailto:' + profile.email" class="text-violet-300 hover:text-violet-200 font-medium underline underline-offset-4 ml-1 break-all sm:break-normal">
                {{ profile.email }}
              </a>
            </div>

            <!-- Social Icon Circles -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              @for (social of profile.socials; track social.label) {
                <a
                  [href]="social.href"
                  [attr.target]="social.icon === 'mail' ? null : '_blank'"
                  [attr.rel]="social.icon === 'mail' ? null : 'noopener noreferrer'"
                  [attr.aria-label]="social.label"
                  [title]="social.label"
                  class="w-11 h-11 rounded-full bg-white/[0.05] border border-white/15 flex items-center justify-center text-slate-300 hover:bg-violet-600 hover:border-violet-500 hover:text-white transition-all duration-200 hover:-translate-y-0.5">
                  @switch (social.icon) {
                    @case ('github') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                        <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clip-rule="evenodd"/>
                      </svg>
                    }
                    @case ('linkedin') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/>
                      </svg>
                    }
                    @case ('mail') {
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                    }
                    @default {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    }
                  }
                </a>
              }
            </div>
          </div>

          <!-- Right: Contact Form -->
          <div appScrollReveal animationClass="reveal-right" [delay]="100" class="lg:col-span-7">
            <form (ngSubmit)="onSubmit()" class="card-surface rounded-3xl p-6 md:p-8 space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label class="block">
                  <span class="sr-only">Your Name</span>
                  <div class="relative">
                    <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="senderName"
                      [(ngModel)]="senderName"
                      required
                      placeholder="Your Name"
                      class="w-full rounded-xl bg-[#090c1a] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500 transition-colors" />
                  </div>
                </label>

                <label class="block">
                  <span class="sr-only">Your Email</span>
                  <div class="relative">
                    <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                    </span>
                    <input
                      type="email"
                      name="senderEmail"
                      [(ngModel)]="senderEmail"
                      required
                      placeholder="Your Email"
                      class="w-full rounded-xl bg-[#090c1a] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500 transition-colors" />
                  </div>
                </label>
              </div>

              <label class="block">
                <span class="sr-only">Your Message</span>
                <div class="relative">
                  <span class="absolute left-3.5 top-3.5 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-4 h-4">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                    </svg>
                  </span>
                  <textarea
                    name="message"
                    [(ngModel)]="message"
                    rows="4"
                    required
                    placeholder="Your Message"
                    class="w-full rounded-xl bg-[#090c1a] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"></textarea>
                </div>
              </label>

              @if (formError()) {
                <p class="text-xs font-medium text-rose-400">
                  {{ formError() }}
                </p>
              }

              @if (submitted()) {
                <div
                  role="status"
                  aria-live="polite"
                  class="rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-200 flex items-center gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-4 h-4 text-emerald-400 shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <span>Message sent successfully</span>
                </div>
              }

              <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  [disabled]="sending()"
                  class="btn-violet px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                  @if (sending()) {
                    <svg class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
                      <path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"></path>
                    </svg>
                    <span>Sending...</span>
                  } @else {
                    <span>Send</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-4 h-4">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Clean Footer -->
        <footer class="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div class="flex items-center gap-2">
            <span class="font-mono font-bold text-violet-400">&lt;/&gt;</span>
            <span class="font-semibold text-white">{{ profile.name }}</span>
          </div>
          <p>© 2026 {{ profile.name }}. Built with Angular &amp; Tailwind CSS.</p>
        </footer>
      </div>
    </section>
  `
})
export class CtaComponent {
  readonly profile = PORTFOLIO_DATA.profile;

  senderName = '';
  senderEmail = '';
  message = '';

  sending = signal(false);
  submitted = signal(false);
  formError = signal('');

  async onSubmit() {
    if (this.sending()) {
      return;
    }

    const name = this.senderName.trim();
    const email = this.senderEmail.trim();
    const msg = this.message.trim();

    if (!name || !email || !msg) {
      this.formError.set('Please fill in your name, email, and message before sending.');
      this.submitted.set(false);
      return;
    }

    if (!email.includes('@')) {
      this.formError.set('Please enter a valid email address.');
      this.submitted.set(false);
      return;
    }

    const { serviceId, templateId, publicKey } = this.profile.emailjs;
    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId.startsWith('YOUR_') ||
      templateId.startsWith('YOUR_') ||
      publicKey.startsWith('YOUR_')
    ) {
      this.formError.set(
        'EmailJS is not configured yet. Add your Service ID, Template ID, and Public Key in portfolio.data.ts.'
      );
      this.submitted.set(false);
      return;
    }

    this.formError.set('');
    this.submitted.set(false);
    this.sending.set(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name,
            from_name: name,
            email,
            from_email: email,
            reply_to: email,
            to_email: this.profile.email,
            title: `Portfolio Inquiry from ${name}`,
            message: msg
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(errorText || 'Unable to send message via EmailJS right now.');
      }

      this.submitted.set(true);
      this.senderName = '';
      this.senderEmail = '';
      this.message = '';
    } catch (err) {
      const errorMessage =
        err instanceof Error && err.name === 'AbortError'
          ? 'Request timed out. Please check your connection and try again.'
          : err instanceof Error && err.message
            ? err.message
            : 'Could not send your message right now. Please try again in a moment.';
      this.formError.set(errorMessage);
    } finally {
      clearTimeout(timeoutId);
      this.sending.set(false);
    }
  }
}
