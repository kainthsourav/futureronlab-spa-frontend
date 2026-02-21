import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contact {
  private fb = inject(FormBuilder);
  protected readonly isSubmitting = signal(false);
  protected readonly submitState = signal<'idle' | 'success' | 'error'>('idle');
  protected readonly isSubmitAttempted = signal(false);

  protected readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', Validators.required],
    website: [''] // Honeypot field - should remain empty
  });

  protected shouldShowError(fieldName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const field = this.contactForm.controls[fieldName];
    return (field.touched || this.isSubmitAttempted()) && field.invalid;
  }

  protected async onSubmit(): Promise<void> {
    this.isSubmitAttempted.set(true);
    
    if (this.contactForm.invalid || this.isSubmitting()) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitState.set('idle');

    const formValue = this.contactForm.getRawValue();

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formValue.name,
          email: formValue.email,
          subject: formValue.subject,
          message: formValue.message,
          website: formValue.website // Honeypot field
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Contact form error:', response.status, errorData);
        throw new Error('Contact form submission failed.');
      }

      this.submitState.set('success');
      this.contactForm.reset();
      this.isSubmitAttempted.set(false);
    } catch (error) {
      console.error('Contact form submission error:', error);
      this.submitState.set('error');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
