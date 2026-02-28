import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Careers } from './careers';

describe('Careers', () => {
  let component: Careers;
  let fixture: ComponentFixture<Careers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Careers],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Careers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
