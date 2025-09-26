import { Component } from '@angular/core';
import { Carousel, Slide } from './components/carousel/carousel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Carousel],
  template: `
    <app-carousel [slides]="slides"></app-carousel>
  `
})
export class App {
  slides: Slide[] = [
    { title: 'Primer slide', text: 'Texto del primer slide', cta:{label:'Ver más', href:'#'} },
    { title: 'Segundo slide', text: 'Texto del segundo slide' },
    { title: 'Tercer slide', text: 'Texto del tercer slide' }
  ];
}
