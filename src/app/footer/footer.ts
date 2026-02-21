import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer {
  showContactNotification(event: PointerEvent): void {
    event.preventDefault();
    window.alert('Please contact us at contact@futuronlabs.com');
  }

}
