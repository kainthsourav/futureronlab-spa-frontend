import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row mb-5">
          <div class="col-lg-6 mx-auto text-center">
            <h2 class="display-5 fw-bold text-primary mb-3">Contact Us</h2>
            <p class="lead text-muted">Ready to start your next project? Get in touch with us.</p>
          </div>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm">
              <div class="card-body p-5">
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label for="name" class="form-label fw-semibold">Your Name</label>
                      <input type="text" class="form-control form-control-lg" id="name" formControlName="name" placeholder="Enter your name">
                      <div *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched" class="text-danger small mt-1">
                        Name is required.
                      </div>
                    </div>
                    <div class="col-md-6">
                      <label for="email" class="form-label fw-semibold">Email address</label>
                      <input type="email" class="form-control form-control-lg" id="email" formControlName="email" placeholder="name@example.com">
                      <div *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched" class="text-danger small mt-1">
                        Please enter a valid email.
                      </div>
                    </div>
                  </div>
                  <div class="mb-3">
                    <label for="message" class="form-label fw-semibold">Message</label>
                    <textarea class="form-control form-control-lg" id="message" rows="5" formControlName="message" placeholder="Tell us about your project..."></textarea>
                    <div *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched" class="text-danger small mt-1">
                      Message is required.
                    </div>
                  </div>
                  <div class="text-center">
                    <button type="submit" class="btn btn-primary btn-lg px-5" [disabled]="contactForm.invalid">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./contact.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contact {
  private fb = inject(FormBuilder);

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required]
  });

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Form submitted:', this.contactForm.value);
      // Here you could send to a service
      alert('Thank you for your message!');
      this.contactForm.reset();
    }
  }
}
