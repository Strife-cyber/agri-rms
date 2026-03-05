package org.smarteis.agrirmsbackend.repository

import org.smarteis.agrirmsbackend.model.*
import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface UserRepository : JpaRepository<User, Long> {
    fun findByEmail(email: String): User?
}

interface FarmRepository : JpaRepository<Farm, Long>

interface PlotRepository : JpaRepository<Plot, UUID>

interface ActivityRepository : JpaRepository<Activity, Long>

interface StockRepository : JpaRepository<Stock, Long>

interface SettingRepository : JpaRepository<Setting, Long>
