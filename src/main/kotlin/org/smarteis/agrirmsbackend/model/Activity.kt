package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*
import java.time.LocalDateTime

@Entity
@Table(name = "activities")
data class Activity(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plot_id", nullable = false)
    var plot: Plot,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var type: ActivityType = ActivityType.OTHER,

    @Column(name = "input_id")
    var inputId: Long? = null,

    var quantity: Double? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "operator_id")
    var operator: User? = null,

    @Column(nullable = false)
    var date: LocalDateTime = LocalDateTime.now(),

    @Column(columnDefinition = "TEXT")
    var notes: String? = null,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: ActivityStatus = ActivityStatus.pending
)

enum class ActivityType {
    PHYTO, SEEDING, HARVEST, OTHER
}

enum class ActivityStatus {
    pending, in_progress, completed
}
