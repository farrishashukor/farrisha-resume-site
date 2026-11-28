
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  selectedCategory = 'all';

  setFilter(category: string): void {
    this.selectedCategory = category;
  }

  isVisible(category: string): boolean {
    return this.selectedCategory === 'all' ||
      this.selectedCategory === category;
  }
}
