import { Injectable, computed, signal } from '@angular/core';
import { DashboardStats } from '../models/dashboard-stats.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly stats = signal<DashboardStats>({
    totalProjects: 8,
    activeTasks: 17,
    completedTasks: 42,
    aiRequests: 11,
  });

  readonly statCards = computed(() => [
  {
    title: 'Total Projects',
    value: this.stats().totalProjects,
  },
  {
    title: 'Active Tasks',
    value: this.stats().activeTasks,
  },
  {
    title: 'Completed Tasks',
    value: this.stats().completedTasks,
  },
  {
    title: 'AI Requests',
    value: this.stats().aiRequests,
  },
]);
}