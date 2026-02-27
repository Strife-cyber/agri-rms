import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivityService } from '../../core/services/activity.service';
import { Activity } from '../../core/models/api.models';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './activities.html',
  styleUrl: './activities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivitiesComponent implements OnInit {
  private activityService = inject(ActivityService);

  activities = signal<Activity[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.isLoading.set(true);
    this.activityService.getActivities().subscribe({
      next: (data) => {
        this.activities.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
