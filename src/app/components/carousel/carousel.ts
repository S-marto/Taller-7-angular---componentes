import { Component, Input } from '@angular/core';
import { CarouselSlide } from '../carousel-slide/carousel-slide';

export interface Slide {
  title: string;
  text: string;
  cta?: { label: string; href: string };
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CarouselSlide],
  templateUrl: './carousel.html'
})
export class Carousel {
  @Input({ required: true }) slides!: Slide[];
}
