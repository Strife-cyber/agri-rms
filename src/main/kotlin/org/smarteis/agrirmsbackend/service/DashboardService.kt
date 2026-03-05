package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.repository.ActivityRepository
import org.smarteis.agrirmsbackend.repository.FarmRepository
import org.smarteis.agrirmsbackend.repository.StockRepository
import org.springframework.stereotype.Service

@Service
class DashboardService(
    private val farmRepository: FarmRepository,
    private val activityRepository: ActivityRepository,
    private val stockRepository: StockRepository
) {
    fun getStats(): Map<String, Any> {
        return mapOf(
            "totalFarms" to farmRepository.count(),
            "totalActivities" to activityRepository.count(),
            "totalStocks" to stockRepository.count()
        )
    }

    fun getForecast(): Map<String, Any> {
        return mapOf("forecast" to "Forecast data placeholder")
    }

    fun getPerformance(): Map<String, Any> {
        return mapOf("performance" to "Performance data placeholder")
    }
}
