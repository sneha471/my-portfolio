import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio.data';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

type ProjectFilter = 'All' | ProjectItem['category'];

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="projects" class="border-b border-white/[0.07] bg-[#0a0e1d]">
      <div class="section-shell py-16 md:py-20">
        <div appScrollReveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Featured Projects
            </h2>
            <p class="text-slate-400 text-sm md:text-base mt-2">
              Full-stack web applications, responsive interfaces, and tested API integrations.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            @for (filter of filters; track filter) {
              <button
                type="button"
                (click)="selectedFilter.set(filter)"
                class="px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border"
                [class]="selectedFilter() === filter
                  ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-600/25'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-violet-400/40 hover:text-white'">
                {{ filter }}
              </button>
            }
          </div>
        </div>

        <!-- 3-Column Project Cards (Matching Reference Light/Purple Contrast) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          @for (project of filteredProjects(); track project.id; let i = $index) {
            <article
              appScrollReveal
              animationClass="reveal-scale"
              [delay]="i * 90"
              class="rounded-3xl overflow-hidden bg-white text-slate-900 shadow-2xl shadow-black/40 border border-white/15 flex flex-col group transition-transform duration-300 hover:-translate-y-1.5">
              <!-- Purple Top Preview Banner -->
              <div class="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-4 pb-0">
                <div class="bg-white rounded-t-xl shadow-lg overflow-hidden border border-slate-200/80 h-44 flex flex-col">
                  <!-- Mini Browser Bar -->
                  <div class="h-6 bg-slate-100 border-b border-slate-200 px-3 flex items-center justify-between">
                    <div class="flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                    </div>
                    <span class="text-[10px] font-mono text-slate-400 truncate max-w-[140px]">{{ project.id }}.app</span>
                  </div>

                  <!-- Bespoke Mini App Preview -->
                  @switch (project.previewVariant) {
                    @case ('student') {
                      <div class="p-3 flex-1 bg-slate-50 flex flex-col justify-between">
                        <div class="flex items-center justify-between">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-violet-700">Student Directory</span>
                          <span class="px-2 py-0.5 rounded-full bg-violet-600 text-white text-[9px] font-semibold">+ Add Student</span>
                        </div>
                        <div class="space-y-1.5 my-1">
                          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-md px-2.5 py-1.5">
                            <div class="flex items-center gap-2">
                              <span class="w-4 h-4 rounded-full bg-violet-100 text-violet-700 text-[8px] font-bold flex items-center justify-center">S1</span>
                              <div class="h-2 w-16 bg-slate-200 rounded"></div>
                            </div>
                            <span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[8px] font-semibold">Active</span>
                          </div>
                          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-md px-2.5 py-1.5">
                            <div class="flex items-center gap-2">
                              <span class="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[8px] font-bold flex items-center justify-center">S2</span>
                              <div class="h-2 w-20 bg-slate-200 rounded"></div>
                            </div>
                            <span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[8px] font-semibold">Active</span>
                          </div>
                          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-md px-2.5 py-1.5">
                            <div class="flex items-center gap-2">
                              <span class="w-4 h-4 rounded-full bg-purple-100 text-purple-700 text-[8px] font-bold flex items-center justify-center">S3</span>
                              <div class="h-2 w-14 bg-slate-200 rounded"></div>
                            </div>
                            <span class="px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 text-[8px] font-semibold">Edit</span>
                          </div>
                        </div>
                      </div>
                    }
                    @case ('tutorhub') {
                      <div class="p-3 flex-1 bg-gradient-to-br from-slate-50 to-violet-50/70 flex flex-col justify-between">
                        <div class="flex items-center justify-between">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-violet-700">TutorHub Mentors</span>
                          <span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-semibold">Book Session</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 my-1">
                          <div class="bg-white rounded-lg border border-slate-200 p-2 space-y-1.5 shadow-xs">
                            <div class="flex items-center gap-1.5">
                              <span class="w-5 h-5 rounded-full bg-violet-600 text-white text-[8px] font-bold flex items-center justify-center">T1</span>
                              <div class="h-2 w-12 bg-slate-200 rounded"></div>
                            </div>
                            <div class="h-1.5 w-16 bg-violet-100 rounded"></div>
                            <div class="h-4 w-full rounded bg-violet-600/90"></div>
                          </div>
                          <div class="bg-white rounded-lg border border-slate-200 p-2 space-y-1.5 shadow-xs">
                            <div class="flex items-center gap-1.5">
                              <span class="w-5 h-5 rounded-full bg-indigo-600 text-white text-[8px] font-bold flex items-center justify-center">T2</span>
                              <div class="h-2 w-12 bg-slate-200 rounded"></div>
                            </div>
                            <div class="h-1.5 w-14 bg-indigo-100 rounded"></div>
                            <div class="h-4 w-full rounded bg-slate-900"></div>
                          </div>
                        </div>
                      </div>
                    }
                    @default {
                      <div class="p-3 flex-1 bg-[#0f172a] text-white flex flex-col justify-between">
                        <div class="flex items-center justify-between text-[9px] font-mono">
                          <span class="text-violet-300">SCORE: 1240</span>
                          <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">LVL 03</span>
                        </div>
                        <div class="flex items-center justify-center gap-3 my-1">
                          <div class="w-8 h-8 rounded-lg bg-violet-500/30 border border-violet-400/50 flex items-center justify-center text-xs font-bold text-violet-200">▲</div>
                          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg flex items-center justify-center text-sm font-extrabold">★</div>
                          <div class="w-8 h-8 rounded-lg bg-indigo-500/30 border border-indigo-400/50 flex items-center justify-center text-xs font-bold text-indigo-200">●</div>
                        </div>
                        <div class="flex items-center justify-between">
                          <div class="h-2 w-20 bg-slate-700 rounded-full overflow-hidden">
                            <div class="h-full w-3/4 bg-violet-400"></div>
                          </div>
                          <span class="px-2.5 py-0.5 rounded-full bg-violet-600 text-[9px] font-semibold">PLAY</span>
                        </div>
                      </div>
                    }
                  }
                </div>
              </div>

              <!-- Card Body -->
              <div class="p-6 flex-1 flex flex-col">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100 px-2.5 py-0.5 rounded-full">
                    {{ project.category }}
                  </span>
                </div>

                <h3 class="text-lg font-bold text-slate-900 mb-2">
                  {{ project.title }}
                </h3>
                <p class="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {{ project.summary }}
                </p>

                <!-- Tech Stack Pills -->
                <div class="flex flex-wrap gap-1.5 mb-5">
                  @for (tech of project.techStack; track tech) {
                    <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                      {{ tech }}
                    </span>
                  }
                </div>

                <!-- Actions -->
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    (click)="activeProject.set(project)"
                    class="flex-1 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3.5 h-3.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                    <span>Case Study</span>
                  </button>

                  <a
                    [href]="project.sourceUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5">
                      <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clip-rule="evenodd"/>
                    </svg>
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Case Study Modal -->
      @if (activeProject(); as selected) {
        <div
          class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          (click)="activeProject.set(null)">
          <div
            class="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#10152b] border border-white/15 p-5 sm:p-6 md:p-8 shadow-2xl space-y-5"
            (click)="$event.stopPropagation()">
            <div class="flex items-start justify-between gap-4">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-violet-300">{{ selected.category }}</span>
                <h3 class="text-2xl font-bold text-white mt-1">{{ selected.title }}</h3>
              </div>
              <button
                type="button"
                (click)="activeProject.set(null)"
                aria-label="Close project details"
                class="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 cursor-pointer">
                ✕
              </button>
            </div>

            <p class="text-slate-300 text-sm md:text-base leading-relaxed">
              {{ selected.description }}
            </p>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Key Implementation Highlights</h4>
              <ul class="space-y-2">
                @for (point of selected.highlights; track point) {
                  <li class="flex items-start gap-2.5 text-sm text-slate-200">
                    <span class="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0"></span>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="flex flex-wrap gap-2 pt-1">
              @for (tech of selected.techStack; track tech) {
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/15 text-violet-200 border border-violet-500/30">
                  {{ tech }}
                </span>
              }
            </div>

            <div class="pt-3 border-t border-white/10 flex justify-end gap-3">
              <a
                [href]="selected.sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-violet px-5 py-2.5 rounded-full text-xs font-semibold">
                View on GitHub
              </a>
              <button
                type="button"
                (click)="activeProject.set(null)"
                class="btn-ghost-dark px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      }
    </section>
  `
})
export class PortfolioComponent {
  readonly allProjects = PORTFOLIO_DATA.projects;
  readonly filters: ProjectFilter[] = ['All', 'Full Stack', 'Frontend', 'Backend & QA'];

  selectedFilter = signal<ProjectFilter>('All');
  activeProject = signal<ProjectItem | null>(null);

  filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    if (filter === 'All') {
      return this.allProjects;
    }
    return this.allProjects.filter((project) => project.category === filter);
  });
}
