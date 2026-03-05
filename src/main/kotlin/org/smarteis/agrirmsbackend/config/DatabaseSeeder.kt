package org.smarteis.agrirmsbackend.config

import net.datafaker.Faker
import org.smarteis.agrirmsbackend.model.*
import org.smarteis.agrirmsbackend.repository.*
import org.springframework.boot.CommandLineRunner
import org.springframework.context.annotation.Configuration
import org.springframework.security.crypto.password.PasswordEncoder
import java.time.ZoneId
import java.util.concurrent.TimeUnit
import org.springframework.transaction.annotation.Transactional

@Configuration
class DatabaseSeeder(
    private val userRepository: UserRepository,
    private val farmRepository: FarmRepository,
    private val plotRepository: PlotRepository,
    private val stockRepository: StockRepository,
    private val activityRepository: ActivityRepository,
    private val settingRepository: SettingRepository,
    private val passwordEncoder: PasswordEncoder
) : CommandLineRunner {

    @Transactional
    override fun run(vararg args: String) {
        if (userRepository.count() > 0) {
            println("Database already seeded. Skipping...")
            return
        }

        println("Starting backend database seeding process...")
        val faker = Faker()
        val hashedPassword = passwordEncoder.encode("password123") ?: throw RuntimeException("Failed to hash password")

        // 1. Create Organization Settings
        val setting = Setting(
            orgName = "AgriCorp Global",
            timezone = "Europe/Paris",
            notifications = "{\"stock_alerts\":true,\"weekly_reports\":true}"
        )
        if (settingRepository.count() == 0L) {
             settingRepository.save(setting)
        }

        // 2. Create Farms
        val farms = mutableListOf<Farm>()
        for (i in 1..5) {
            val cultureType = listOf("Cereals", "Vineyards", "Orchards", "Vegetables").random()
            val status = listOf(FarmStatus.ACTIVE, FarmStatus.MAINTENANCE).random()
            val farm = Farm(
                name = faker.company().name() + " Farm",
                location = faker.address().streetAddress(),
                city = faker.address().city(),
                surfaceTotal = faker.number().randomDouble(2, 50, 500),
                cultureType = cultureType,
                status = status
            )
            farms.add(farmRepository.save(farm))
        }

        // 3. Create Users
        val users = mutableListOf<User>()
        // Admin
        val admin = User(
            firstname = "Admin",
            lastname = "User",
            email = "admin@example.com",
            password = hashedPassword,
            role = UserRole.ADMIN,
            farm = farms[0],
            status = UserStatus.ACTIVE
        )
        users.add(userRepository.save(admin))

        // Managers and Operators
        for (i in 1..15) {
            val user = User(
                firstname = faker.name().firstName() ?: "User",
                lastname = faker.name().lastName() ?: "Last",
                email = faker.internet().emailAddress() ?: "user${i}@example.com",
                password = hashedPassword,
                role = listOf(UserRole.MANAGER, UserRole.OPERATOR).random(),
                farm = farms.random(),
                status = UserStatus.ACTIVE
            )
            users.add(userRepository.save(user))
        }

        // 4. Create Plots
        val plots = mutableListOf<Plot>()
        for (farm in farms) {
            val plotCount = faker.number().numberBetween(3, 8)
            for (i in 1..plotCount) {
                val plot = Plot(
                    name = "Plot " + java.util.UUID.randomUUID().toString().take(3).uppercase(),
                    farm = farm,
                    culture = farm.cultureType,
                    surface = faker.number().randomDouble(2, 5, 50),
                    geoJson = "{\"type\":\"Polygon\",\"coordinates\":[]}",
                    lastActivity = faker.date().past(30, TimeUnit.DAYS).toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime()
                )
                plots.add(plotRepository.save(plot))
            }
        }

        // 5. Create Stocks
        val stockTypes = listOf(StockType.FERTILIZER, StockType.PHYTO, StockType.SEED)
        for (i in 1..20) {
            val stock = Stock(
                name = faker.commerce().productName(),
                type = stockTypes.random(),
                quantity = faker.number().randomDouble(2, 0, 1000),
                unit = listOf(StockUnit.kg, StockUnit.L).random(),
                threshold = faker.number().randomDouble(2, 10, 50),
                warehouse = "Warehouse " + listOf("A", "B", "C", "D").random()
            )
            stockRepository.save(stock)
        }

        // 6. Create Activities
        val activityTypes = listOf(ActivityType.PHYTO, ActivityType.SEEDING, ActivityType.HARVEST, ActivityType.OTHER)
        val statuses = listOf(ActivityStatus.pending, ActivityStatus.in_progress, ActivityStatus.completed)

        for (i in 1..50) {
            val activity = Activity(
                plot = plots.random(),
                type = activityTypes.random(),
                inputId = faker.number().numberBetween(1, 20).toLong(),
                quantity = faker.number().randomDouble(2, 1, 100),
                operator = users.random(),
                date = faker.date().past(365, TimeUnit.DAYS).toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime(),
                notes = faker.lorem().sentence(),
                status = statuses.random()
            )
            activityRepository.save(activity)
        }

        println("Seeding complete: ")
        println("- 1 Organization Setting")
        println("- ${farms.size} Farms")
        println("- ${users.size} Users")
        println("- ${plots.size} Plots")
        println("- 20 Stock items")
        println("- 50 Activities")
        println("Default Admin Login -> Email: admin@example.com | Password: password123")
    }
}
