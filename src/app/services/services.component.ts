import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="section-padding  bg-secondary   text-white rounded-[60px] mx-4 md:mx-12 my-12 transition-colors duration-300">
      <div appScrollReveal class="flex flex-col md:flex-row justify-between items-end mb-20">
        <div>
          <h2 class="text-4xl md:text-6xl uppercase tracking-tighter leading-none mb-6">
            My <span class="text-primary italic">Services</span>
          </h2>
          <p class="text-muted max-w-md text-sm md:text-base">
            I help brands and companies create high-impact websites and digital experiences that deliver consistent results.
          </p>
        </div>
        <div class="mt-8 md:mt-0">
          <button class="bg-primary/10 border border-primary/20 text-primary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
            View All Services
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- UI/UX Design -->
        <div appScrollReveal animationClass="reveal-scale" [delay]="100" class="bg-bg-color p-12 rounded-[40px] border border-border-color hover:border-primary/30 transition-all group shadow-sm">
          <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-primary group-hover:text-white transition-colors">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold mb-4">Frontend developer</h3>
          <p class="text-muted text-sm leading-relaxed mb-8">
           Can create a beutifull frontend with the help of anuglar , Typescript , tailwindcss , npm  with proper api communication 
          </p>
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>

        <!-- Web Design -->
        <div appScrollReveal animationClass="reveal-scale" [delay]="200" class="bg-bg-color p-12 rounded-[40px] border border-border-color hover:border-primary/30 transition-all group shadow-sm">
          <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-primary group-hover:text-white transition-colors">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold mb-4">Backend Developer</h3>
          <p class="text-muted text-sm leading-relaxed mb-8">
            I can build a Backend for the project with use of node , Mysql , Rest-Api , i  will do proper testing of the api  ,typescript , i also had worked with django and  other backend framework 
          </p>
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>

        <!-- Landing Page -->
        <div appScrollReveal animationClass="reveal-scale" [delay]="300" class="bg-bg-color p-12 rounded-[40px] border border-border-color hover:border-primary/30 transition-all group shadow-sm">
          <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-primary group-hover:text-white transition-colors">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold mb-4">Testing</h3>
          <p class="text-muted text-sm leading-relaxed mb-8">
           I can provide manual testing , automation testing , bug Repoting ,SDLC and Stlc , Functional testing  
          </p>
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class ServicesComponent {}
