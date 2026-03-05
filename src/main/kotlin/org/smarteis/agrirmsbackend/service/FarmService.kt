package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.model.Farm
import org.smarteis.agrirmsbackend.model.Plot
import org.smarteis.agrirmsbackend.repository.FarmRepository
import org.smarteis.agrirmsbackend.repository.PlotRepository
import org.springframework.stereotype.Service

@Service
class FarmService(
    private val farmRepository: FarmRepository,
    private val plotRepository: PlotRepository
) {
    fun getFarms(): List<Farm> {
        return farmRepository.findAll()
    }

    fun createFarm(farm: Farm): Farm {
        return farmRepository.save(farm)
    }

    fun getPlots(): List<Plot> {
        return plotRepository.findAll()
    }
}
