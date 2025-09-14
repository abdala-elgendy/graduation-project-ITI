import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() viewChange = new EventEmitter<'home' | 'latest' | 'about'>();
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToHome() {
    this.viewChange.emit('home');
    this.isMenuOpen = false;
  }

  navigateToLatest() {
    this.viewChange.emit('latest');
    this.isMenuOpen = false;
  }

  navigateToAbout() {
    this.viewChange.emit('about');
    this.isMenuOpen = false;
  }
}
