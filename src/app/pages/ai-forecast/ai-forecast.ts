import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ai-forecast',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ai-forecast.html',
  styleUrl: './ai-forecast.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiForecastComponent {}
