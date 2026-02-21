import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './why-us.html',
  styleUrls: ['./why-us.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WhyUs {}
