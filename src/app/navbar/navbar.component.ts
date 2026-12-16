import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../data/portfolio.data';

interface NavLink {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="sticky top-0 z-50 glass-nav">
      <nav class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3">
        <!-- Brand -->
        <a href="#home" (click)="setActive('home')" class="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400 font-mono font-bold text-xs sm:text-sm group-hover:bg-violet-600 group-hover:text-white transition-colors">
            &lt;/&gt;
          </span>
          <span class="font-display font-bold text-base sm:text-lg tracking-tight text-white">
            {{ brandName }}
          </span>
        </a>

        <!-- Desktop Links -->
        <div class="hidden lg:flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.08] rounded-full p-1.5">
          @for (link of navLinks; track link.id) {
            <a
              [href]="'#' + link.id"
              (click)="setActive(link.id)"
              class="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
              [class]="activeSection() === link.id
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-600/30'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'">
              {{ link.label }}
            </a>
          }
        </div>

        <!-- Right CTA + Mobile Menu Toggle -->
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            (click)="setActive('contact')"
            class="btn-violet px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 sm:gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-3.5 h-3.5 sm:w-4 sm:h-4 hidden sm:block">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
            <span>Let's Talk</span>
          </a>

          <button
            type="button"
            (click)="mobileMenuOpen.set(!mobileMenuOpen())"
            aria-label="Toggle navigation menu"
            class="lg:hidden w-10 h-10 rounded-xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-slate-200 hover:border-violet-400 transition-colors">
            @if (!mobileMenuOpen()) {
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            }
          </button>
        </div>
      </nav>

      <!-- Mobile Dropdown -->
      @if (mobileMenuOpen()) {
        <div class="lg:hidden border-t border-white/10 bg-[#0b0f20]/95 backdrop-blur-xl px-5 py-4 space-y-1.5">
          @for (link of navLinks; track link.id) {
            <a
              [href]="'#' + link.id"
              (click)="onMobileSelect(link.id)"
              class="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
              [class]="activeSection() === link.id
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'">
              {{ link.label }}
            </a>
          }
        </div>
      }
    </header>
  `
})
export class NavbarComponent {
  readonly brandName = PORTFOLIO_DATA.profile.brandName;
  readonly navLinks: NavLink[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  activeSection = signal<string>('home');
  mobileMenuOpen = signal<boolean>(false);

  setActive(id: string) {
    this.activeSection.set(id);
  }

  onMobileSelect(id: string) {
    this.activeSection.set(id);
    this.mobileMenuOpen.set(false);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const offset = 140;
    for (let i = this.navLinks.length - 1; i >= 0; i--) {
      const id = this.navLinks[i].id;
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          this.activeSection.set(id);
          break;
        }
      }
    }
  }
}
