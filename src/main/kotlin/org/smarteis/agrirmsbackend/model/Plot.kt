package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "plots")
data class Plot(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(nullable = false)
    var name: String = "",

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farm_id", nullable = false)
    var farm: Farm,

    var culture: String? = null,
    var surface: Double? = null,

    @Column(name = "geo_json", columnDefinition = "TEXT")
    var geoJson: String? = null,

    @Column(name = "last_activity")
    var lastActivity: LocalDateTime? = null
)
