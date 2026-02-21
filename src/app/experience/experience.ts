import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Experience {}
