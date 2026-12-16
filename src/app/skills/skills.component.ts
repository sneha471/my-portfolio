import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

type SkillFilter = 'All' | SkillItem['category'];

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="skills" class="border-b border-white/[0.07]">
      <div class="section-shell py-16 md:py-20">
        <div appScrollReveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-white">
              My Skills
            </h2>
            <p class="text-slate-400 text-sm md:text-base mt-2">
              Technologies and QA practices I use to build and verify web applications.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            @for (tab of categories; track tab) {
              <button
                type="button"
                (click)="selectedCategory.set(tab)"
                class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border"
                [class]="selectedCategory() === tab
                  ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-600/25'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-violet-400/40 hover:text-white'">
                {{ tab }}
              </button>
            }
          </div>
        </div>

        <!-- Skill Tiles Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          @for (skill of filteredSkills(); track skill.id; let i = $index) {
            <button
              type="button"
              (click)="activeSkill.set(skill)"
              appScrollReveal
              animationClass="reveal-scale"
              [delay]="(i % 6) * 50"
              class="group text-left rounded-2xl p-4 card-surface hover:border-violet-500/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500/50"
              [class.ring-2]="activeSkill()?.id === skill.id"
              [class.ring-violet-500]="activeSkill()?.id === skill.id">
              <div
                class="w-12 h-12 rounded-xl flex items-center justify-center mb-3 mx-auto border border-white/10 transition-transform duration-200 group-hover:scale-105"
                [style.background]="'linear-gradient(135deg, ' + skill.accent + '28, rgba(15, 19, 38, 0.9))'">
                @switch (skill.id) {
                  @case ('html') {
                    <span class="font-mono font-extrabold text-sm" [style.color]="skill.accent">&lt;5&gt;</span>
                  }
                  @case ('css') {
                    <span class="font-mono font-extrabold text-sm" [style.color]="skill.accent">#CSS</span>
                  }
                  @case ('js') {
                    <span class="font-mono font-extrabold text-sm" [style.color]="skill.accent">JS</span>
                  }
                  @case ('ts') {
                    <span class="font-mono font-extrabold text-sm" [style.color]="skill.accent">TS</span>
                  }
                  @case ('angular') {
                    <svg viewBox="0 0 24 24" class="w-6 h-6" [style.color]="skill.accent" fill="currentColor">
                      <path d="M12 2L3 5.2l1.4 11.8L12 22l7.6-5L21 5.2 12 2zm0 3.2l5.1 11.2h-2l-1.1-2.6h-4L9 16.4H7L12 5.2zm0 4.3l-1.3 3h2.6L12 9.5z"/>
                    </svg>
                  }
                  @case ('tailwind') {
                    <svg viewBox="0 0 24 24" class="w-6 h-6" [style.color]="skill.accent" fill="currentColor">
                      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"/>
                    </svg>
                  }
                  @case ('node') {
                    <span class="font-mono font-extrabold text-xs" [style.color]="skill.accent">NODE</span>
                  }
                  @case ('django') {
                    <span class="font-mono font-extrabold text-sm" [style.color]="skill.accent">dj</span>
                  }
                  @case ('mysql') {
                    <span class="font-mono font-extrabold text-xs" [style.color]="skill.accent">SQL</span>
                  }
                  @case ('api') {
                    <span class="font-mono font-extrabold text-xs" [style.color]="skill.accent">&#123;&#125;</span>
                  }
                  @case ('qa') {
                    <svg viewBox="0 0 24 24" class="w-6 h-6" [style.color]="skill.accent" fill="none" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                    </svg>
                  }
                  @default {
                    <span class="font-mono font-extrabold text-xs" [style.color]="skill.accent">GIT</span>
                  }
                }
              </div>

              <p class="text-center text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                {{ skill.name }}
              </p>
              <p class="text-center text-[11px] text-slate-400 mt-0.5">
                {{ skill.category }}
              </p>
            </button>
          }
        </div>

        <!-- Selected Skill Detail Strip -->
        @if (activeSkill(); as selected) {
          <div class="mt-6 rounded-2xl bg-violet-600/10 border border-violet-500/25 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-violet-300">{{ selected.category }}</span>
              <h3 class="text-base font-bold text-white">{{ selected.name }}</h3>
            </div>
            <p class="text-sm text-slate-300">{{ selected.description }}</p>
          </div>
        }
      </div>
    </section>
  `
})
export class SkillsComponent {
  readonly allSkills = PORTFOLIO_DATA.skills;
  readonly categories: SkillFilter[] = ['All', 'Frontend', 'Backend', 'Database', 'Testing & Tools'];

  selectedCategory = signal<SkillFilter>('All');
  activeSkill = signal<SkillItem | null>(PORTFOLIO_DATA.skills[4]); // Highlight Angular by default

  filteredSkills = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return this.allSkills;
    }
    return this.allSkills.filter((skill) => skill.category === category);
  });
}
