import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { buildResumePdfBlob } from '../utils/resume-pdf';

@Component({
  selector: 'app-cv-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen) {
      <div
        class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        (click)="close.emit()">
        <div
          class="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0f1429] border border-white/15 p-6 md:p-8 shadow-2xl space-y-6"
          (click)="$event.stopPropagation()">
          <!-- Header -->
          <div class="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <h3 class="text-2xl font-bold text-white">{{ data.profile.name }}</h3>
              <p class="text-sm font-semibold text-violet-300 mt-0.5">{{ data.profile.role }}</p>
              <p class="text-xs text-slate-400 mt-1">{{ data.profile.email }}</p>
            </div>
            <button
              type="button"
              (click)="close.emit()"
              aria-label="Close resume preview"
              class="no-print w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 cursor-pointer">
              ✕
            </button>
          </div>

          <!-- Summary -->
          <div class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-violet-300">Profile Summary</h4>
            <p class="text-sm text-slate-300 leading-relaxed">{{ data.profile.aboutBio }}</p>
          </div>

          <!-- Core Skills -->
          <div class="space-y-2.5">
            <h4 class="text-xs font-bold uppercase tracking-wider text-violet-300">Technical Skills</h4>
            <div class="flex flex-wrap gap-2">
              @for (skill of data.skills; track skill.id) {
                <span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-200">
                  {{ skill.name }}
                </span>
              }
            </div>
          </div>

          <!-- Projects -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wider text-violet-300">Featured Projects</h4>
            @for (project of data.projects; track project.id) {
              <div class="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div class="flex flex-wrap justify-between gap-2">
                  <p class="text-sm font-bold text-white">{{ project.title }}</p>
                  <a
                    [href]="project.sourceUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-xs text-violet-300 hover:text-violet-200 underline underline-offset-2">
                    GitHub
                  </a>
                </div>
                <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">{{ project.summary }}</p>
              </div>
            }
          </div>

          <!-- Experience -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wider text-violet-300">Experience &amp; Focus Areas</h4>
            @for (exp of data.experiences; track exp.role) {
              <div class="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div class="flex flex-wrap justify-between gap-2">
                  <p class="text-sm font-bold text-white">{{ exp.role }}</p>
                  <span class="text-xs text-violet-300">{{ exp.period }}</span>
                </div>
                <p class="text-xs text-slate-400 mt-0.5">{{ exp.organization }}</p>
                <p class="text-xs text-slate-300 mt-2 leading-relaxed">{{ exp.summary }}</p>
              </div>
            }
          </div>

          <!-- Actions -->
          <div class="no-print pt-4 border-t border-white/10 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              (click)="downloadTextCv()"
              class="btn-ghost-dark px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
              Download (.txt)
            </button>
            <button
              type="button"
              (click)="printCv()"
              class="btn-ghost-dark px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
              Print
            </button>
            <button
              type="button"
              (click)="downloadPdfCv()"
              class="btn-violet px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
              Save PDF
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class CvModalComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  readonly data = PORTFOLIO_DATA;

  printCv() {
    window.print();
  }

  downloadPdfCv() {
    const blob = buildResumePdfBlob();
    this.triggerDownload(blob, 'Sneha-Rai-Resume.pdf');
  }

  downloadTextCv() {
    const lines = [
      `${this.data.profile.name} — ${this.data.profile.role}`,
      `Email: ${this.data.profile.email}`,
      '',
      'SUMMARY',
      this.data.profile.aboutBio,
      '',
      'TECHNICAL SKILLS',
      this.data.skills.map((s) => `${s.name} (${s.category})`).join(', '),
      '',
      'FEATURED PROJECTS',
      ...this.data.projects.map(
        (p) => `- ${p.title} [${p.techStack.join(', ')}]: ${p.summary}`
      ),
      '',
      'EXPERIENCE',
      ...this.data.experiences.map(
        (e) => `- ${e.role} | ${e.organization} (${e.period})\n  ${e.summary}`
      )
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    this.triggerDownload(blob, 'Sneha-Rai-Resume.txt');
  }

  private triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
