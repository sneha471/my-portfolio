import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input() animationClass: string = 'reveal';
  @Input() threshold: number = 0.08;
  @Input() delay: number = 0;

  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const element = this.el.nativeElement;
    element.classList.add(this.animationClass);

    if (this.delay > 0) {
      element.style.transitionDelay = `${this.delay}ms`;
    }

    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('active');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('active');
            this.observer?.unobserve(element);
          }
        }
      },
      { root: null, threshold: this.threshold }
    );

    this.observer.observe(element);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
