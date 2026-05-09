import { Component, computed, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe],
})
export class HeroPageComponent {
  name = signal('Iron Man');
  age = signal(45);
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  capitalizeName = computed(() => this.name().toUpperCase());

  changeHero() {
    this.name.update((n) => 'Spiderman');
    this.age.update((n) => 22);
  }
  resetForm() {
    this.name.update((n) => 'Iron Man');
    this.age.update((n) => 45);
  }
  changeAge() {
    this.age.update((n) => 60);
  }
}
