import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './careers.html',
  styleUrls: ['./careers.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Careers {}
