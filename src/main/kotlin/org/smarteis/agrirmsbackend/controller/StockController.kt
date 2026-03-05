package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.model.Stock
import org.smarteis.agrirmsbackend.service.StockService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class StockController(
    private val stockService: StockService
) {

    @GetMapping("/stocks")
    fun getStocks(): ResponseEntity<List<Stock>> {
        return ResponseEntity.ok(stockService.getStocks())
    }

    @PatchMapping("/stocks/{id}/adjust")
    fun adjustStock(
        @PathVariable id: Long,
        @RequestBody request: Map<String, Double>
    ): ResponseEntity<Stock> {
        val adjustment = request["quantity"] ?: 0.0
        return ResponseEntity.ok(stockService.adjustStock(id, adjustment))
    }
}
