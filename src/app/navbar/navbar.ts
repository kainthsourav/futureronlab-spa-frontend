import { Component, ChangeDetectionStrategy, ElementRef, HostListener, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Navbar {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.isMenuOpen) {
      return;
    }

    const clickedTarget = event.target as Node | null;
    if (clickedTarget && !this.elementRef.nativeElement.contains(clickedTarget)) {
      this.closeMenu();
    }
  }
}
