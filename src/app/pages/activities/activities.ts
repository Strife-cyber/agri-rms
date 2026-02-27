import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './activities.html',
  styleUrl: './activities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivitiesComponent {}
