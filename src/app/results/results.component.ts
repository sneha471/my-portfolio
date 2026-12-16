import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="section-padding bg-dark text-white rounded-[60px] mx-4 md:mx-12 my-12 transition-colors duration-300">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div appScrollReveal animationClass="reveal-left">
          <h2 class="text-4xl md:text-6xl uppercase tracking-tighter leading-tight mb-12">
            Testimonials that <span class="text-primary italic">Speak</span> to My Results
          </h2>
          
          <div class="grid grid-cols-2 gap-8">
            <div appScrollReveal animationClass="reveal-scale" [delay]="100">
              <p class="text-5xl md:text-7xl font-display font-bold text-primary mb-2">98%</p>
              <p class="text-xs uppercase tracking-widest text-gray-400 font-bold">Client Satisfaction</p>
            </div>
            <div appScrollReveal animationClass="reveal-scale" [delay]="200">
              <p class="text-5xl md:text-7xl font-display font-bold text-primary mb-2">120+</p>
              <p class="text-xs uppercase tracking-widest text-gray-400 font-bold">Projects Completed</p>
            </div>
          </div>
        </div>

        <div appScrollReveal animationClass="reveal-right" class="space-y-8">
          <!-- Testimonial 1 -->
          <div class="bg-secondary p-10 rounded-[40px] border border-white/5 relative">
            <svg class="absolute top-10 right-10 w-12 h-12 text-primary opacity-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.017C5.91243 23 5.017 22.1046 5.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.017C5.91243 23 5.017 22.1046 5.017 21Z" />
            </svg>
            <p class="text-xl leading-relaxed mb-8 italic">"The level of detail and creativity Jenny brings to every project is astounding. Our conversion rates increased by 40% after the redesign."</p>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full overflow-hidden bg-accent">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" alt="Client" class="w-full h-full object-cover">
              </div>
              <div>
                <p class="font-bold">Jonathan Doe</p>
                <p class="text-xs text-gray-500 uppercase tracking-widest">Director, TechFlow</p>
              </div>
            </div>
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
export class ResultsComponent {}
