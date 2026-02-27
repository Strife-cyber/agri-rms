import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-plots',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './plots.html',
  styleUrl: './plots.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlotsComponent {}
