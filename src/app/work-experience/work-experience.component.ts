import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-work-experience',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="experience" class="border-b border-white/[0.07]">
      <div class="section-shell py-16 md:py-20">
        <div appScrollReveal class="mb-12">
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Work Experience
          </h2>
          <p class="text-slate-400 text-sm md:text-base mt-2">
            Hands-on web development, API engineering, and quality assurance journey.
          </p>
        </div>

        <!-- Timeline Layout Matching Reference -->
        <div class="relative pl-7 md:pl-9 space-y-8 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-violet-500 before:via-purple-500/50 before:to-transparent">
          @for (exp of experiences; track exp.role; let i = $index) {
            <div
              appScrollReveal
              animationClass="reveal-left"
              [delay]="i * 100"
              class="relative card-surface rounded-2xl p-5 sm:p-6 md:p-7 hover:border-violet-500/40 transition-colors">
              <!-- Timeline Dot -->
              <span class="absolute -left-[26px] md:-left-[34px] top-7 w-4 h-4 rounded-full bg-violet-500 ring-4 ring-[#080b16] shadow-[0_0_16px_rgba(139,92,246,0.9)]"></span>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                <!-- Left: Role & Dates -->
                <div class="lg:col-span-5">
                  <h3 class="text-lg md:text-xl font-bold text-white">
                    {{ exp.role }}
                  </h3>
                  <p class="text-sm font-medium text-violet-300 mt-1">
                    {{ exp.organization }}
                  </p>
                  <span class="inline-block mt-2.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-300">
                    {{ exp.period }}
                  </span>
                </div>

                <!-- Right: Summary & Responsibilities -->
                <div class="lg:col-span-7 space-y-3">
                  <p class="text-sm md:text-base text-slate-200 leading-relaxed">
                    {{ exp.summary }}
                  </p>
                  <ul class="space-y-1.5">
                    @for (bullet of exp.bullets; track bullet) {
                      <li class="flex items-start gap-2.5 text-sm text-slate-400">
                        <span class="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0"></span>
                        <span>{{ bullet }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class WorkExperienceComponent {
  readonly experiences = PORTFOLIO_DATA.experiences;
}
