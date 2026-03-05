package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.service.DashboardService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class DashboardController(
    private val dashboardService: DashboardService
) {

    @GetMapping("/dashboard/stats")
    fun getStats(): ResponseEntity<Map<String, Any>> {
        return ResponseEntity.ok(dashboardService.getStats())
    }

    @GetMapping("/ai/forecast/yield")
    fun getForecast(): ResponseEntity<Map<String, Any>> {
        return ResponseEntity.ok(dashboardService.getForecast())
    }

    @GetMapping("/reports/performance")
    fun getPerformance(): ResponseEntity<Map<String, Any>> {
        return ResponseEntity.ok(dashboardService.getPerformance())
    }
}
