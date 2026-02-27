# AgriRMS API Specification v1.0

This document outlines the REST API requirements for the AgriRMS platform. The API must support the frontend application by providing secure data persistence, real-time status updates, and analytical processing.

## 1. Authentication & Identity (IAM)
**Why:** To ensure secure access, manage user sessions, and enforce role-based access control (RBAC).

### `POST /api/auth/login`
- **Request:** `{ "username": "email@example.com", "password": "..." }`
- **Response:** `{ "token": "JWT_STRING", "user": { "id": 1, "role": "admin", "name": "Jean Dupont" } }`

### `POST /api/auth/register`
- **Request:** `{ "firstname": "...", "lastname": "...", "email": "...", "password": "...", "role": "...", "farm_id": 1 }`
- **Response:** `201 Created`

### `GET /api/users`
- **Why:** For the Admin Users management screen.
- **Response:** `Array<{ id: number, name: string, email: string, role: string, last_login: string, status: 'active'|'suspended' }>`

---

## 2. Exploitation Management
**Why:** Centralized management of geographic and administrative units.

### `GET /api/farms`
- **Response:** `Array<{ id: number, name: string, city: string, surface_total: number, plot_count: number, manager_name: string, status: 'active'|'maintenance' }>`

### `POST /api/farms`
- **Request:** `{ "name": "...", "location": "...", "manager_id": 1, "culture_type": "..." }`

### `GET /api/plots`
- **Why:** For the mapping and plot tracking view.
- **Query Params:** `farm_id`, `culture_type`
- **Response:** `Array<{ id: string, name: string, farm_id: number, culture: string, surface: number, geo_json: object, last_activity: string }>`

---

## 3. Operational Journal (Activities)
**Why:** To track all field interventions for traceability and cost analysis.

### `GET /api/activities`
- **Query Params:** `period`, `type`, `plot_id`
- **Response:** `Array<{ id: number, date: string, plot_name: string, type: string, operator: string, notes: string, status: 'pending'|'in_progress'|'completed' }>`

### `POST /api/activities`
- **Request:** `{ "plot_id": "...", "type": "PHYTO|SEEDING|HARVEST", "input_id": 10, "quantity": 200 }`

---

## 4. Inventory & Stocks
**Why:** Real-time tracking of inputs to prevent stockouts during critical periods.

### `GET /api/stocks`
- **Response:** `Array<{ id: number, name: string, type: 'FERTILIZER|PHYTO|SEED', quantity: number, unit: 'kg|L', threshold: number, warehouse: string }>`

### `PATCH /api/stocks/{id}/adjust`
- **Request:** `{ "adjustment": -50, "reason": "Activity #402" }`

---

## 5. Intelligence & Dashboard
**Why:** Aggregating raw data into actionable insights and AI predictions.

### `GET /api/dashboard/stats`
- **Why:** Powers the "Stat Cards" on the global dashboard.
- **Response:** `{ "avg_yield": 8.4, "yield_trend": 5.2, "production_cost": 845, "margin_est": 320, "active_plots": 24, "critical_stocks": 3 }`

### `GET /api/ai/forecast/yield`
- **Why:** Powers the AI Yield Forecast page.
- **Query Params:** `plot_id`, `culture`
- **Response:** `{ "predicted_yield": 8.7, "confidence_score": 0.94, "factors": ["weather", "soil_moisture"], "timestamp": "..." }`

### `GET /api/reports/performance`
- **Why:** Generates data for the Reports page tables and exports.
- **Response:** `Array<{ date: string, site: string, culture: string, kpi: string, value: number, trend: number }>`

---

## 6. System Settings
**Why:** Global configuration and user preferences.

### `GET /api/settings/org`
- **Response:** `{ "org_name": "AgriCorp", "timezone": "Europe/Paris", "notifications": { "stock_alerts": true, "weekly_reports": false } }`

### `PUT /api/settings/org`
- **Request:** Full or partial settings object.

---

## Global Technical Requirements
1. **Format:** JSON.
2. **Standard Errors:** 
   - `401 Unauthorized` (Invalid token)
   - `403 Forbidden` (Insufficient role permissions)
   - `422 Unprocessable Entity` (Validation errors)
3. **Pagination:** All `GET` list endpoints must support `limit` and `offset` parameters.
4. **Rate Limiting:** Thresholds for public-facing endpoints (Login/Register).
