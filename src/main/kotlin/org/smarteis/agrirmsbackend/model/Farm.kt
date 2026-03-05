package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*

@Entity
@Table(name = "farms")
data class Farm(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false)
    var name: String = "",

    var location: String? = null,
    var city: String? = null,

    @Column(name = "surface_total")
    var surfaceTotal: Double? = null,

    @Column(name = "culture_type")
    var cultureType: String? = null,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: FarmStatus = FarmStatus.ACTIVE,

    @Column(name = "manager_id")
    var managerId: Long? = null
)

enum class FarmStatus {
    ACTIVE, MAINTENANCE, active, maintenance
}
