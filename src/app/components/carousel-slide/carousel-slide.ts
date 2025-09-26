import { Component, Input } from '@angular/core';
import type { Slide } from '../carousel/./carousel';

@Component({
  selector: 'app-carousel-slide',
  standalone: true,
  template: `
  <div class="carousel-item" [class.active]="active">
    <svg class="bd-placeholder-img" width="100%" height="100%"
         xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
    </svg>

    <div class="container">
      <div class="carousel-caption">
        <h1>{{ slide.title }}</h1>
        <p>{{ slide.text }}</p>

        @if (slide.cta; as cta) {
          <p>
            <a class="btn btn-lg btn-primary" [href]="cta.href">{{ cta.label }}</a>
          </p>
        }
      </div>
    </div>
  </div>
  `
})
export class CarouselSlide {
  @Input({ required: true }) slide!: Slide;
  @Input() active = false;
}
