package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.model.Stock
import org.smarteis.agrirmsbackend.repository.StockRepository
import org.springframework.stereotype.Service

@Service
class StockService(
    private val stockRepository: StockRepository
) {
    fun getStocks(): List<Stock> {
        return stockRepository.findAll()
    }

    fun adjustStock(id: Long, adjustment: Double): Stock {
        val stock = stockRepository.findById(id).orElseThrow { org.smarteis.agrirmsbackend.exception.ResourceNotFoundException("Stock not found") }
        stock.quantity += adjustment
        return stockRepository.save(stock)
    }
}
