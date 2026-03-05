package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*

@Entity
@Table(name = "stocks")
data class Stock(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false)
    var name: String = "",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var type: StockType = StockType.OTHER,

    @Column(nullable = false)
    var quantity: Double = 0.0,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var unit: StockUnit = StockUnit.kg,

    @Column(nullable = false)
    var threshold: Double = 0.0,

    var warehouse: String? = null
)

enum class StockType {
    FERTILIZER, PHYTO, SEED, OTHER
}

enum class StockUnit {
    kg, L, KG
}
