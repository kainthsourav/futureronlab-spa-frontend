import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close menu when clicking outside navbar', () => {
    component.isMenuOpen = true;
    fixture.detectChanges();

    document.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(component.isMenuOpen).toBe(false);
  });

  it('should keep menu open when clicking inside navbar', () => {
    component.isMenuOpen = true;
    fixture.detectChanges();

    const navElement = fixture.nativeElement.querySelector('.navbar') as HTMLElement;
    navElement.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(component.isMenuOpen).toBe(true);
  });
});
