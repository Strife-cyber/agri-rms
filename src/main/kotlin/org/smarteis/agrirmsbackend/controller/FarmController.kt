package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.model.Farm
import org.smarteis.agrirmsbackend.model.Plot
import org.smarteis.agrirmsbackend.service.FarmService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class FarmController(
    private val farmService: FarmService
) {

    @GetMapping("/farms")
    fun getFarms(): ResponseEntity<List<Farm>> {
        return ResponseEntity.ok(farmService.getFarms())
    }

    @PostMapping("/farms")
    fun createFarm(@RequestBody farm: Farm): ResponseEntity<Farm> {
        return ResponseEntity.ok(farmService.createFarm(farm))
    }

    @GetMapping("/plots")
    fun getPlots(): ResponseEntity<List<Plot>> {
        return ResponseEntity.ok(farmService.getPlots())
    }
}
