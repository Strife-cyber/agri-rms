export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  last_login: string;
  status: 'active' | 'suspended';
}

export interface Farm {
  id: number;
  name: string;
  city: string;
  surface_total: number;
  plot_count: number;
  manager_name: string;
  status: 'active' | 'maintenance';
}

export interface Plot {
  id: string;
  name: string;
  farm_id: number;
  culture: string;
  surface: number;
  geo_json: any;
  last_activity: string;
}

export interface Activity {
  id: number;
  date: string;
  plot_name: string;
  type: string;
  operator: string;
  notes: string;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface Stock {
  id: number;
  name: string;
  type: 'FERTILIZER' | 'PHYTO' | 'SEED';
  quantity: number;
  unit: 'kg' | 'L';
  threshold: number;
  warehouse: string;
}

export interface DashboardStats {
  avg_yield: number;
  yield_trend: number;
  production_cost: number;
  margin_est: number;
  active_plots: number;
  critical_stocks: number;
}

export interface AIForecast {
  predicted_yield: number;
  confidence_score: number;
  factors: string[];
  timestamp: string;
}

export interface ReportPerformance {
  date: string;
  site: string;
  culture: string;
  kpi: string;
  value: number;
  trend: number;
}

export interface OrgSettings {
  org_name: string;
  timezone: string;
  notifications: {
    stock_alerts: boolean;
    weekly_reports: boolean;
  };
}
