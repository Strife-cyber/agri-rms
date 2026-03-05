package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*

@Entity
@Table(name = "settings")
data class Setting(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(name = "org_name", nullable = false)
    var orgName: String = "AgriCorp",

    @Column(nullable = false)
    var timezone: String = "Europe/Paris",

    @Column(columnDefinition = "TEXT")
    var notifications: String? = "{\"stock_alerts\":true,\"weekly_reports\":false}"
)
