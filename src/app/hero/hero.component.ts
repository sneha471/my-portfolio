import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="home" class="relative overflow-hidden border-b border-white/[0.07]">
      <!-- Ambient Background Glows -->
      <div class="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-violet-600/20 blur-[130px]"></div>
      <div class="pointer-events-none absolute bottom-0 left-[-10%] w-[420px] h-[420px] rounded-full bg-indigo-600/15 blur-[120px]"></div>

      <div class="section-shell pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <!-- Left Content -->
          <div class="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div appScrollReveal class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/25 text-violet-300 text-xs font-semibold tracking-wide">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Available for Web Developer Opportunities
            </div>

            <div appScrollReveal [delay]="80" class="space-y-2">
              <p class="text-base sm:text-lg md:text-xl text-slate-300 font-medium">
                {{ profile.greeting }}
              </p>
              <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                {{ profile.name }}
              </h1>
              <p class="text-lg sm:text-2xl md:text-[26px] font-bold bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                {{ profile.role }}
              </p>
            </div>

            <p appScrollReveal [delay]="140" class="text-slate-300/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              {{ profile.tagline }}
            </p>

            <!-- Action Buttons -->
            <div appScrollReveal [delay]="200" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4 pt-2 max-w-md mx-auto lg:mx-0 lg:max-w-none">
              <a
                href="#projects"
                class="btn-violet px-7 py-3.5 rounded-full text-sm md:text-base font-semibold inline-flex items-center justify-center gap-2.5 group">
                <span>View Projects</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-4 h-4 group-hover:translate-x-1 transition-transform">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>

              <button
                type="button"
                (click)="openCv.emit()"
                class="btn-ghost-dark px-7 py-3.5 rounded-full text-sm md:text-base font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 text-violet-300">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download CV</span>
              </button>
            </div>

            <!-- Key Highlights / Stats Strip -->
            <div appScrollReveal [delay]="260" class="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl mx-auto lg:mx-0 border-t border-white/10">
              @for (stat of profile.stats; track stat.label; let idx = $index) {
                <div [class]="idx > 0 ? 'pt-3 border-t border-white/10 sm:pt-0 sm:border-t-0 sm:border-l sm:pl-6' : ''">
                  <p class="text-base sm:text-lg md:text-xl font-bold text-white font-display">{{ stat.value }}</p>
                  <p class="text-xs sm:text-sm text-slate-400 mt-0.5">{{ stat.label }}</p>
                </div>
              }
            </div>
          </div>

          <!-- Right Visual: Harmonized Organic Shape + Portrait -->
          <div appScrollReveal animationClass="reveal-scale" [delay]="150" class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="relative w-[255px] sm:w-[320px] md:w-[360px] xl:w-[390px] aspect-square flex items-center justify-center">
              <!-- Outer Organic Purple Glow & Matching Contour -->
              <div class="absolute inset-1 rounded-[47%_53%_50%_50%/44%_44%_56%_56%] bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 opacity-85 blur-[2px] shadow-[0_0_85px_rgba(124,58,237,0.45)]"></div>
              <div class="absolute -inset-2 rounded-[47%_53%_50%_50%/44%_44%_56%_56%] border border-violet-400/25 pointer-events-none"></div>

              <!-- Portrait Frame Matching the Exact Organic Silhouette -->
              <div class="relative z-10 w-[89%] h-[89%] rounded-[47%_53%_50%_50%/44%_44%_56%_56%] overflow-hidden bg-[#121731] ring-2 ring-violet-300/35 shadow-2xl">
                @if (!photoMissing()) {
                  <img
                    [src]="profile.photoPath"
                    [alt]="profile.name + ' - ' + profile.role"
                    (error)="photoMissing.set(true)"
                    class="w-full h-full object-cover object-[50%_18%]" />
                  <div class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090c1b]/85 via-[#090c1b]/30 to-transparent"></div>
                } @else {
                  <!-- Stylized Developer Avatar & Code Card Fallback -->
                  <div class="w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#171d3d] via-[#121731] to-[#0c1024]">
                    <!-- Mini Editor Header -->
                    <div class="flex items-center justify-between border-b border-white/10 pb-3">
                      <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                      </div>
                      <span class="text-[11px] font-mono text-slate-400">developer.ts</span>
                    </div>

                    <!-- Stylized Developer Avatar SVG -->
                    <div class="flex-1 flex items-center justify-center py-2">
                      <svg viewBox="0 0 220 210" class="w-48 h-48 drop-shadow-xl" aria-label="Developer illustration">
                        <defs>
                          <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#7c3aed"/>
                            <stop offset="100%" stop-color="#4f46e5"/>
                          </linearGradient>
                          <linearGradient id="laptopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#334155"/>
                            <stop offset="100%" stop-color="#1e293b"/>
                          </linearGradient>
                        </defs>
                        <!-- Soft halo -->
                        <circle cx="110" cy="90" r="68" fill="#7c3aed" opacity="0.16"/>
                        <!-- Hair back -->
                        <path d="M68 78 C66 42, 154 42, 152 78 L156 118 C156 124, 146 126, 142 120 L78 120 C74 126, 64 124, 64 118 Z" fill="#1e1b4b"/>
                        <!-- Shoulders / Sweater -->
                        <path d="M52 178 C54 140, 80 128, 110 128 C140 128, 166 140, 168 178 Z" fill="url(#shirtGrad)"/>
                        <!-- Neck -->
                        <rect x="98" y="110" width="24" height="24" rx="10" fill="#f1c7a6"/>
                        <!-- Face -->
                        <ellipse cx="110" cy="84" rx="28" ry="32" fill="#f6d2b6"/>
                        <!-- Hair bangs -->
                        <path d="M80 78 C84 52, 138 50, 140 78 C130 64, 96 64, 80 78 Z" fill="#1e1b4b"/>
                        <!-- Eyes & Smile -->
                        <circle cx="99" cy="84" r="2.8" fill="#1e293b"/>
                        <circle cx="121" cy="84" r="2.8" fill="#1e293b"/>
                        <path d="M101 97 Q110 104 119 97" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
                        <!-- Glasses -->
                        <rect x="89" y="77" width="18" height="13" rx="4" fill="none" stroke="#a78bfa" stroke-width="2"/>
                        <rect x="113" y="77" width="18" height="13" rx="4" fill="none" stroke="#a78bfa" stroke-width="2"/>
                        <line x1="107" y1="83" x2="113" y2="83" stroke="#a78bfa" stroke-width="2"/>
                        <!-- Laptop -->
                        <rect x="58" y="148" width="104" height="50" rx="8" fill="url(#laptopGrad)" stroke="#64748b" stroke-width="1.5"/>
                        <text x="110" y="177" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="14" font-weight="bold">&lt;/&gt;</text>
                      </svg>
                    </div>

                    <!-- Mini Code Snippet Footer -->
                    <div class="rounded-xl bg-[#090c1a]/90 border border-white/10 p-3 font-mono text-[11px] leading-relaxed text-slate-300">
                      <div><span class="text-violet-400">const</span> <span class="text-sky-300">dev</span> = &#123;</div>
                      <div class="pl-3">stack: [<span class="text-emerald-300">'Angular'</span>, <span class="text-emerald-300">'Node'</span>, <span class="text-emerald-300">'Django'</span>],</div>
                      <div class="pl-3">focus: <span class="text-amber-300">'Clean UI &amp; Quality QA'</span></div>
                      <div>&#125;;</div>
                    </div>
                  </div>
                }

              </div>

              <!-- Floating Role Pill Anchored Cleanly at Bottom of Organic Shape -->
              <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-[#090c1b]/95 backdrop-blur-md border border-violet-400/30 shadow-xl flex items-center gap-3 whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span class="text-xs font-semibold text-white">{{ profile.name }}</span>
                </div>
                <span class="text-white/20">•</span>
                <span class="text-[11px] font-mono text-violet-300">Full Stack</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  @Output() openCv = new EventEmitter<void>();

  readonly profile = PORTFOLIO_DATA.profile;
  photoMissing = signal<boolean>(false);
}
