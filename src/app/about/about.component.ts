import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="about" class="border-b border-white/[0.07] bg-[#0a0e1d]">
      <div class="section-shell">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
          <!-- Left: Square Profile Card + Endorsement -->
          <div appScrollReveal animationClass="reveal-left" class="md:col-span-5 lg:col-span-3 flex flex-col gap-4 items-center md:items-start">
            <div class="relative rounded-2xl overflow-hidden bg-gradient-to-br from-violet-600/20 to-[#11162e] border border-white/15 max-w-[240px] w-full shadow-xl flex flex-col">
              <div class="w-full aspect-square overflow-hidden bg-[#121731] flex items-center justify-center">
                @if (!photoMissing()) {
                  <img
                    [src]="profile.photoPath"
                    [alt]="profile.name"
                    (error)="photoMissing.set(true)"
                    class="w-full h-full object-cover object-[50%_18%]" />
                } @else {
                  <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white font-display font-extrabold text-2xl shadow-lg shadow-violet-600/30">
                    {{ profile.initials }}
                  </div>
                }
              </div>
              <div class="px-4 py-3 text-center border-t border-white/10 bg-[#0d1226]/95">
                <p class="text-sm font-semibold text-white">{{ profile.name }}</p>
                <p class="text-xs text-violet-300 mt-0.5">Web Developer</p>
              </div>
            </div>

            <blockquote class="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 text-xs text-slate-300 leading-relaxed max-w-[260px] w-full text-center md:text-left">
              “{{ profile.instructorQuote }}”
              <footer class="mt-1.5 text-[11px] font-semibold text-violet-300">
                — {{ profile.instructorAttribution }}
              </footer>
            </blockquote>
          </div>

          <!-- Center: About Me Bio -->
          <div appScrollReveal [delay]="100" class="md:col-span-7 lg:col-span-5 space-y-4 text-center md:text-left">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              About Me
            </h2>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
              {{ profile.aboutBio }}
            </p>
          </div>

          <!-- Right: Key Highlights (Matching Reference 3-Item List) -->
          <div appScrollReveal animationClass="reveal-right" [delay]="160" class="md:col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
            @for (item of profile.highlights; track item.label) {
              <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/40 transition-colors">
                <div class="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                  @switch (item.icon) {
                    @case ('location') {
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                    }
                    @case ('education') {
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                      </svg>
                    }
                    @default {
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                      </svg>
                    }
                  }
                </div>
                <span class="text-sm font-medium text-slate-200">{{ item.label }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  readonly profile = PORTFOLIO_DATA.profile;
  photoMissing = signal<boolean>(false);
}
