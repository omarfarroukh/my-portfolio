import { Component } from '@angular/core';
import { ExperienceComponent } from './experience/experience';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExperienceComponent],
  template: `<app-experience></app-experience>`,
  styles: []
})
export class App {}
