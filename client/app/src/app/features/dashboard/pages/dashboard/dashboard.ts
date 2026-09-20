import { Component, inject } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { StatCard } from '../../components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  imports: [StatCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly dashboardService = inject(DashboardService);
 readonly statCards = this.dashboardService.statCards;
}
