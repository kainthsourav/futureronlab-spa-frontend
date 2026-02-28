import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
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
  protected readonly isContactWindowOpen = signal(false);

  closeContactNotification(): void {
    this.isContactWindowOpen.set(false);
  }

}
